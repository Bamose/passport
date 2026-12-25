package et.passguard.officer.ui

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import et.passguard.officer.check.Light
import et.passguard.officer.data.Appearance
import et.passguard.officer.data.Language

data class Palette(
    val background: Color,
    val foreground: Color,
    val surface: Color,
    val muted: Color,
    val fill: Color,
    val accent: Color,
    val onAccent: Color,
    val warning: Color,
    val danger: Color,
    val border: Color,
)

private val LightPalette = Palette(
    background = Color(0xFFF8FAF9),
    foreground = Color(0xFF0F1F1A),
    surface = Color(0xFFFFFFFF),
    muted = Color(0xFF56645E),
    fill = Color(0xFFEDF2EF),
    accent = Color(0xFF047857),
    onAccent = Color(0xFFFFFFFF),
    warning = Color(0xFFB45309),
    danger = Color(0xFFB91C1C),
    border = Color(0xFFDBE3DF),
)

private val DarkPalette = Palette(
    background = Color(0xFF08130F),
    foreground = Color(0xFFE6F2EC),
    surface = Color(0xFF0F1C17),
    muted = Color(0xFF93A69D),
    fill = Color(0xFF162720),
    accent = Color(0xFF6EE7B7),
    onAccent = Color(0xFF04261B),
    warning = Color(0xFFFBBF24),
    danger = Color(0xFFF87171),
    border = Color(0xFF20332B),
)

private val LocalPalette = staticCompositionLocalOf { LightPalette }
private val LocalLanguage = staticCompositionLocalOf { Language.EN }

val palette: Palette
    @Composable @ReadOnlyComposable get() = LocalPalette.current

val cardShape = RoundedCornerShape(20.dp)
val controlShape = RoundedCornerShape(16.dp)
val photoShape = RoundedCornerShape(12.dp)

@Composable
@ReadOnlyComposable
fun t(en: String, am: String): String = if (LocalLanguage.current == Language.AM) am else en

@Composable
@ReadOnlyComposable
fun lightColor(light: Light): Color = when (light) {
    Light.GREEN -> palette.accent
    Light.AMBER -> palette.warning
    Light.RED -> palette.danger
    Light.GREY -> palette.muted
}

@Composable
fun OfficerTheme(appearance: Appearance, language: Language, content: @Composable () -> Unit) {
    val dark = when (appearance) {
        Appearance.SYSTEM -> isSystemInDarkTheme()
        Appearance.LIGHT -> false
        Appearance.DARK -> true
    }
    val colors = if (dark) DarkPalette else LightPalette
    val scheme = (if (dark) darkColorScheme() else lightColorScheme()).copy(
        primary = colors.accent,
        onPrimary = colors.onAccent,
        background = colors.background,
        onBackground = colors.foreground,
        surface = colors.surface,
        onSurface = colors.foreground,
        onSurfaceVariant = colors.muted,
        outline = colors.border,
        error = colors.danger,
    )
    CompositionLocalProvider(LocalPalette provides colors, LocalLanguage provides language) {
        MaterialTheme(colorScheme = scheme, content = content)
    }
}
