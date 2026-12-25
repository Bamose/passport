package et.passguard.officer.screens

import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat
import et.passguard.officer.CHECK_SCREENS
import et.passguard.officer.MainActivity
import et.passguard.officer.OfficerModel
import et.passguard.officer.R
import et.passguard.officer.Screen
import et.passguard.officer.ui.Notice
import et.passguard.officer.ui.OfficerTheme
import et.passguard.officer.ui.Shell
import et.passguard.officer.ui.palette
import et.passguard.officer.ui.t
import androidx.compose.ui.graphics.luminance

@Composable
fun App(model: OfficerModel, activity: MainActivity) {
    val broken by model.app.storageBroken.collectAsState()
    val settings by model.app.settings.current.collectAsState()
    val area by model.app.areaGuard.current.collectAsState()
    OfficerTheme(settings.appearance, settings.language) {
        val lightBars = palette.background.luminance() > 0.5f
        val view = LocalView.current
        LaunchedEffect(lightBars) {
            WindowCompat.getInsetsController(activity.window, view).run {
                isAppearanceLightStatusBars = lightBars
                isAppearanceLightNavigationBars = lightBars
            }
        }
        when {
            broken -> BrokenScreen()
            !model.pinSet -> SetupScreen(model, activity)
            area.blocked && (model.screen == Screen.HOME || model.screen in CHECK_SCREENS) -> AreaScreen(model, area)
            else -> when (model.screen) {
                Screen.HOME -> HomeScreen(model, activity)
                Screen.SCAN -> ScanScreen(model, activity)
                Screen.MANUAL -> ManualScreen(model)
                Screen.CHIP -> ChipScreen(model, activity)
                Screen.LIVE -> LiveScreen(model, activity)
                Screen.RESULT -> ResultScreen(model)
                Screen.HISTORY -> HistoryScreen(model)
                Screen.PIN -> UnlockScreen(model)
                Screen.ADMIN -> AdminScreen(model, activity)
            }
        }
    }
}

@Composable
private fun BrokenScreen() = Shell(title = t("App data cannot be opened", "የመተግበሪያው መረጃ ሊከፈት አልቻለም")) {
    Notice(
        title = t("Do not use this phone for checks", "ይህን ስልክ ለምርመራ አይጠቀሙ"),
        body = t(
            "The protected data on this phone is damaged. Tell your supervisor.",
            "በዚህ ስልክ ላይ ያለው የተጠበቀ መረጃ ተበላሽቷል። ለተቆጣጣሪዎ ያሳውቁ።",
        ),
        icon = R.drawable.ic_alert,
        color = palette.danger,
    )
}
