package et.passguard.officer.kiosk

import android.Manifest
import android.app.Activity
import android.app.ActivityManager
import android.app.admin.DevicePolicyManager
import android.content.ComponentName
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.os.Build
import android.os.UserManager
import et.passguard.officer.data.Store
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow

enum class LockMode { LOCKED, PINNED, OFF }

data class KioskState(val mode: LockMode, val deviceOwner: Boolean, val escapes: Int)

class Kiosk(private val activity: Activity, private val store: Store, private val ready: () -> Boolean) {
    private val admin = ComponentName(activity, KioskAdminReceiver::class.java)
    private val homeAlias = ComponentName(activity, "et.passguard.officer.KioskHome")
    private val policy = activity.getSystemService(DevicePolicyManager::class.java)
    private val tasks = activity.getSystemService(ActivityManager::class.java)
    private val state = MutableStateFlow(KioskState(LockMode.OFF, isOwner(), escapes()))
    private var released = false
    private var wasPinned = false
    private var asked = false

    val current: StateFlow<KioskState> = state
    val waiting: Boolean get() = asked && !released && state.value.mode == LockMode.OFF

    private fun isOwner() = policy.isDeviceOwnerApp(activity.packageName)

    private fun escapes() = store.read("escapes")?.toInt() ?: 0

    fun onStart() {
        released = false
        asked = false
    }

    fun enforce() {
        if (mode() == LockMode.PINNED && isOwner()) {
            wasPinned = false
            runCatching { activity.stopLockTask() }
        }
        val mode = mode()
        if (mode == LockMode.OFF && ready() && !released) {
            if (wasPinned) {
                wasPinned = false
                asked = false
                store.write("escapes", (escapes() + 1).toString())
            }
            lock()
        }
        val upgrading = mode == LockMode.PINNED && isOwner()
        wasPinned = ready() && !released && !upgrading && (wasPinned || mode != LockMode.OFF)
        refresh()
    }

    private fun lock() {
        if (isOwner()) {
            applyOwnerPolicy()
            runCatching { activity.startLockTask() }
        } else if (!asked && activity.hasWindowFocus()) {
            asked = true
            runCatching { activity.startLockTask() }
        }
    }

    private fun applyOwnerPolicy() {
        policy.setLockTaskPackages(admin, arrayOf(activity.packageName))
        policy.setLockTaskFeatures(admin, DevicePolicyManager.LOCK_TASK_FEATURE_NONE)
        policy.addUserRestriction(admin, UserManager.DISALLOW_SAFE_BOOT)
        policy.setKeyguardDisabled(admin, true)
        setHome(PackageManager.COMPONENT_ENABLED_STATE_ENABLED)
        val home = IntentFilter(Intent.ACTION_MAIN).apply {
            addCategory(Intent.CATEGORY_HOME)
            addCategory(Intent.CATEGORY_DEFAULT)
        }
        policy.addPersistentPreferredActivity(admin, home, homeAlias)
    }

    private fun setHome(state: Int) =
        activity.packageManager.setComponentEnabledSetting(homeAlias, state, PackageManager.DONT_KILL_APP)

    fun allowLocation() {
        if (!isOwner()) {
            return
        }
        val granted = DevicePolicyManager.PERMISSION_GRANT_STATE_GRANTED
        runCatching {
            policy.setPermissionGrantState(admin, activity.packageName, Manifest.permission.ACCESS_FINE_LOCATION, granted)
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            runCatching { policy.setLocationEnabled(admin, true) }
        }
    }

    private fun clearOwnerPolicy() {
        policy.clearPackagePersistentPreferredActivities(admin, activity.packageName)
        setHome(PackageManager.COMPONENT_ENABLED_STATE_DEFAULT)
        policy.clearUserRestriction(admin, UserManager.DISALLOW_SAFE_BOOT)
        policy.setKeyguardDisabled(admin, false)
        policy.setLockTaskPackages(admin, emptyArray())
    }

    fun release() {
        released = true
        wasPinned = false
        runCatching { activity.stopLockTask() }
        if (isOwner()) {
            clearOwnerPolicy()
        }
        refresh()
    }

    @Suppress("DEPRECATION")
    fun removeDeviceOwner() {
        release()
        if (isOwner()) {
            policy.clearDeviceOwnerApp(activity.packageName)
        }
        refresh()
    }

    fun relock() {
        released = false
        asked = false
        enforce()
    }

    fun clearEscapes() {
        store.write("escapes", null)
        refresh()
    }

    private fun mode() = when (tasks.lockTaskModeState) {
        ActivityManager.LOCK_TASK_MODE_LOCKED -> LockMode.LOCKED
        ActivityManager.LOCK_TASK_MODE_PINNED -> LockMode.PINNED
        else -> LockMode.OFF
    }

    private fun refresh() {
        state.value = KioskState(mode(), isOwner(), escapes())
    }
}
