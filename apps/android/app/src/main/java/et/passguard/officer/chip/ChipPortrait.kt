package et.passguard.officer.chip

import org.jmrtd.lds.ImageInfo
import org.jmrtd.lds.icao.DG2File
import org.jmrtd.lds.iso19794.FaceInfo
import org.jmrtd.lds.iso39794.FaceImageDataBlock
import java.io.DataInputStream

fun chipPortrait(dg2: ByteArray): Portrait? = runCatching {
    val images: List<ImageInfo> = DG2File(dg2.inputStream()).subRecords.flatMap {
        when (it) {
            is FaceInfo -> it.faceImageInfos
            is FaceImageDataBlock -> it.representationBlocks
            else -> emptyList()
        }
    }
    val image = images.first()
    val data = ByteArray(image.imageLength)
    DataInputStream(image.imageInputStream).readFully(data)
    Portrait(data, isJpeg2000(data))
}.getOrNull()

internal fun isJpeg2000(data: ByteArray): Boolean {
    fun at(index: Int) = data.getOrNull(index)?.toInt()?.and(0xFF)
    val codestream = at(0) == 0xFF && at(1) == 0x4F && at(2) == 0xFF && at(3) == 0x51
    val container = at(4) == 0x6A && at(5) == 0x50 && at(6) == 0x20 && at(7) == 0x20
    return codestream || container
}
