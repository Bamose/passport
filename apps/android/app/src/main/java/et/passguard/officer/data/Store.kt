package et.passguard.officer.data

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper

class StoredRecord(val seq: Long, val body: String, val synced: Boolean, val rejected: Boolean)

class Store(context: Context) : SQLiteOpenHelper(context, "passguard.db", null, 1) {
    override fun onConfigure(db: SQLiteDatabase) {
        db.enableWriteAheadLogging()
    }

    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL("CREATE TABLE state (name TEXT PRIMARY KEY, value BLOB NOT NULL)")
        db.execSQL(
            "CREATE TABLE records (seq INTEGER PRIMARY KEY, body BLOB NOT NULL, " +
                "synced INTEGER NOT NULL DEFAULT 0, rejected INTEGER NOT NULL DEFAULT 0)",
        )
    }

    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) = Unit

    fun read(name: String): String? =
        readableDatabase.query("state", arrayOf("value"), "name = ?", arrayOf(name), null, null, null).use {
            if (it.moveToFirst()) Vault.open(it.getBlob(0)).decodeToString() else null
        }

    fun write(name: String, value: String?) {
        if (value == null) {
            writableDatabase.delete("state", "name = ?", arrayOf(name))
            return
        }
        val row = ContentValues().apply {
            put("name", name)
            put("value", Vault.seal(value.toByteArray()))
        }
        writableDatabase.insertWithOnConflict("state", null, row, SQLiteDatabase.CONFLICT_REPLACE)
    }

    fun records(): List<StoredRecord> =
        readableDatabase.query("records", arrayOf("seq", "body", "synced", "rejected"), null, null, null, null, "seq").use {
            buildList {
                while (it.moveToNext()) {
                    add(
                        StoredRecord(
                            it.getLong(0),
                            Vault.open(it.getBlob(1)).decodeToString(),
                            it.getInt(2) == 1,
                            it.getInt(3) == 1,
                        ),
                    )
                }
            }
        }

    fun addRecord(body: String): Long {
        val row = ContentValues().apply { put("body", Vault.seal(body.toByteArray())) }
        return writableDatabase.insertOrThrow("records", null, row)
    }

    fun mark(seq: Long, synced: Boolean, rejected: Boolean) {
        val row = ContentValues().apply {
            put("synced", if (synced) 1 else 0)
            put("rejected", if (rejected) 1 else 0)
        }
        writableDatabase.update("records", row, "seq = ?", arrayOf(seq.toString()))
    }

    fun dropThrough(seq: Long) {
        writableDatabase.delete("records", "synced = 1 AND seq <= ?", arrayOf(seq.toString()))
    }
}
