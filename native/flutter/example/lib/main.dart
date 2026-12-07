// UND UI gallery: every v0.1 widget in every theme, light and dark, built
// with widgets.dart only (no MaterialApp, no Material or Cupertino imports).
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:und_ui/und_ui.dart';

void main() => runApp(const GalleryApp());

/// Root of the gallery. Holds the theme choices.
class GalleryApp extends StatefulWidget {
  /// Creates the gallery.
  const GalleryApp({super.key});

  @override
  State<GalleryApp> createState() => _GalleryAppState();
}

class _GalleryAppState extends State<GalleryApp> {
  UndThemeName _theme = UndThemeName.neutral;
  UndThemeMode _mode = UndThemeMode.system;
  bool _rtl = false;

  @override
  Widget build(BuildContext context) {
    return WidgetsApp(
      title: 'UND UI gallery',
      color: const Color(0xFF504FEC),
      // A Navigator route gives focus traversal a scope and gives text fields
      // an Overlay for optional selection handles.
      pageRouteBuilder: <T>(RouteSettings settings, WidgetBuilder builder) =>
          PageRouteBuilder<T>(
            settings: settings,
            pageBuilder: (BuildContext context, _, _) => builder(context),
          ),
      home: Builder(
        builder: (BuildContext context) {
          final Widget page = UndThemeScope(
            theme: _theme,
            mode: _mode,
            child: GalleryPage(
              theme: _theme,
              rtl: _rtl,
              onTheme: (UndThemeName t) => setState(() => _theme = t),
              onMode: (UndThemeMode m) => setState(() => _mode = m),
              onRtl: (bool rtl) => setState(() => _rtl = rtl),
            ),
          );
          if (!_rtl) {
            return page;
          }
          return Directionality(textDirection: TextDirection.rtl, child: page);
        },
      ),
    );
  }
}

/// The scrolling gallery page.
class GalleryPage extends StatefulWidget {
  /// Creates the page.
  const GalleryPage({
    super.key,
    required this.theme,
    required this.rtl,
    required this.onTheme,
    required this.onMode,
    required this.onRtl,
  });

  /// Current theme.
  final UndThemeName theme;

  /// Right-to-left preview.
  final bool rtl;

  /// Theme picker callback.
  final ValueChanged<UndThemeName> onTheme;

  /// Mode picker callback.
  final ValueChanged<UndThemeMode> onMode;

  /// RTL toggle callback.
  final ValueChanged<bool> onRtl;

  @override
  State<GalleryPage> createState() => _GalleryPageState();
}

class _GalleryPageState extends State<GalleryPage> {
  final TextEditingController _email = TextEditingController();
  bool _alerts = true;
  bool _digest = false;
  bool? _all = false;
  bool _saving = false;
  String? _emailError;
  int _likes = 0;

  @override
  void dispose() {
    _email.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    final String value = _email.text.trim();
    setState(() {
      _emailError = value.contains('@')
          ? null
          : 'Enter an email like name@example.in';
      _saving = _emailError == null;
    });
    if (_emailError != null) {
      return;
    }
    await Future<void>.delayed(const Duration(seconds: 2));
    if (mounted) {
      setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final UndThemeData theme = UndTheme.of(context);
    final double width = MediaQuery.sizeOf(context).width;
    final double gutter = width >= UndBreakpoint.md
        ? UndSpacing.s8
        : UndSpacing.s4;

    return ColoredBox(
      color: theme.colors.bgCanvas,
      child: SafeArea(
        child: SingleChildScrollView(
          padding: EdgeInsetsDirectional.symmetric(
            horizontal: gutter,
            vertical: UndSpacing.s6,
          ),
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 720),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: <Widget>[
                  const UndText(
                    'UND UI for Flutter',
                    variant: UndTextVariant.headingXl,
                    headingLevel: 1,
                  ),
                  const SizedBox(height: UndSpacing.s1),
                  const UndText(
                    'Widgets only. 14 themes, light and dark, RTL, text '
                    'scaling and reduced motion.',
                    tone: UndTextTone.muted,
                  ),
                  const SizedBox(height: UndSpacing.s6),
                  _section('Theme', <Widget>[
                    Wrap(
                      spacing: UndSpacing.s2,
                      runSpacing: UndSpacing.s1,
                      children: <Widget>[
                        for (final UndThemeName t in UndThemeName.values)
                          UndButton(
                            label: _title(t.name),
                            size: UndButtonSize.sm,
                            variant: t == widget.theme
                                ? UndButtonVariant.solid
                                : UndButtonVariant.outline,
                            tone: t == widget.theme
                                ? UndTone.primary
                                : UndTone.neutral,
                            semanticLabel: '${_title(t.name)} theme',
                            onPressed: () => widget.onTheme(t),
                          ),
                      ],
                    ),
                    UndSwitch(
                      value: theme.brightness == Brightness.dark,
                      label: 'Dark mode',
                      onChanged: UndThemeData.of(widget.theme).darkOnly
                          ? null
                          : (bool dark) => widget.onMode(
                              dark ? UndThemeMode.dark : UndThemeMode.light,
                            ),
                    ),
                    UndSwitch(
                      value: widget.rtl,
                      label: 'Right-to-left preview',
                      onChanged: widget.onRtl,
                    ),
                  ]),
                  _section('Text', const <Widget>[
                    UndText('Display', variant: UndTextVariant.displayLg),
                    UndText(
                      'Heading',
                      variant: UndTextVariant.headingLg,
                      headingLevel: 3,
                    ),
                    UndText(
                      'Body text reads comfortably at 16 px with a 1.5 line '
                      'height.',
                    ),
                    UndText('नमस्ते! हिंदी पाठ को अधिक लाइन-ऊँचाई मिलती है।'),
                    UndText(
                      'Caption in a muted tone',
                      variant: UndTextVariant.caption,
                      tone: UndTextTone.muted,
                    ),
                  ]),
                  _section('Buttons', <Widget>[
                    for (final UndButtonVariant v in UndButtonVariant.values)
                      Wrap(
                        spacing: UndSpacing.s2,
                        runSpacing: UndSpacing.s1,
                        crossAxisAlignment: WrapCrossAlignment.center,
                        children: <Widget>[
                          for (final UndTone t in <UndTone>[
                            UndTone.primary,
                            UndTone.neutral,
                            UndTone.danger,
                            UndTone.success,
                          ])
                            UndButton(
                              label: '${_title(v.name)} ${t.name}',
                              variant: v,
                              tone: t,
                              onPressed: () {},
                            ),
                        ],
                      ),
                    Wrap(
                      spacing: UndSpacing.s2,
                      runSpacing: UndSpacing.s1,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      children: <Widget>[
                        UndButton(
                          label: 'Small',
                          size: UndButtonSize.sm,
                          onPressed: () {},
                        ),
                        UndButton(label: 'Medium', onPressed: () {}),
                        UndButton(
                          label: 'Large',
                          size: UndButtonSize.lg,
                          onPressed: () {},
                        ),
                        const UndButton(label: 'Disabled', onPressed: null),
                        UndButton(
                          label: 'Like ($_likes)',
                          startIcon: const _StrokeIcon(plus: true),
                          variant: UndButtonVariant.soft,
                          onPressed: () => setState(() => _likes++),
                        ),
                      ],
                    ),
                    Wrap(
                      spacing: UndSpacing.s2,
                      children: <Widget>[
                        UndIconButton(
                          icon: const _StrokeIcon(plus: true),
                          semanticLabel: 'Add',
                          onPressed: () => setState(() => _likes++),
                        ),
                        UndIconButton(
                          icon: const _StrokeIcon(plus: false),
                          semanticLabel: 'Close',
                          variant: UndButtonVariant.outline,
                          onPressed: () {},
                        ),
                        UndIconButton(
                          icon: const _StrokeIcon(plus: false),
                          semanticLabel: 'Delete',
                          variant: UndButtonVariant.solid,
                          tone: UndTone.danger,
                          size: UndButtonSize.sm,
                          onPressed: () {},
                        ),
                      ],
                    ),
                  ]),
                  _section('Badges', <Widget>[
                    Wrap(
                      spacing: UndSpacing.s2,
                      runSpacing: UndSpacing.s2,
                      children: <Widget>[
                        for (final UndTone t in UndTone.values)
                          UndBadge(_title(t.name), tone: t),
                        const UndBadge(
                          'Live',
                          tone: UndTone.danger,
                          variant: UndBadgeVariant.solid,
                          dot: true,
                        ),
                        const UndBadge(
                          'Beta',
                          variant: UndBadgeVariant.outline,
                          size: UndBadgeSize.sm,
                        ),
                        const UndBadge(
                          '3',
                          tone: UndTone.primary,
                          variant: UndBadgeVariant.solid,
                          semanticLabel: '3 unread messages',
                        ),
                      ],
                    ),
                  ]),
                  _section('Cards', <Widget>[
                    const UndCard(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: <Widget>[
                          UndText(
                            'Elevated card',
                            variant: UndTextVariant.headingSm,
                            headingLevel: 3,
                          ),
                          SizedBox(height: UndSpacing.s1),
                          UndText(
                            'Cards hold related content.',
                            tone: UndTextTone.muted,
                          ),
                        ],
                      ),
                    ),
                    const UndCard(
                      variant: UndCardVariant.outlined,
                      child: UndText('Outlined card'),
                    ),
                    UndCard(
                      variant: UndCardVariant.filled,
                      semanticLabel: 'Monsoon clean-up drive, Saturday 9 am',
                      onPressed: () {},
                      child: const Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: <Widget>[
                          UndText(
                            'Monsoon clean-up drive',
                            variant: UndTextVariant.headingSm,
                          ),
                          UndText(
                            'Saturday 9 am. Tap the whole card.',
                            tone: UndTextTone.muted,
                          ),
                        ],
                      ),
                    ),
                  ]),
                  _section('Form', <Widget>[
                    UndTextField(
                      label: 'Email',
                      controller: _email,
                      isRequired: true,
                      placeholder: 'name@example.in',
                      description: 'We send the weekly digest here.',
                      errorText: _emailError,
                      keyboardType: TextInputType.emailAddress,
                      autofillHints: const <String>[AutofillHints.email],
                      textInputAction: TextInputAction.done,
                      onSubmitted: (_) => _submit(),
                    ),
                    UndSwitch(
                      value: _alerts,
                      label: 'Push alerts',
                      onChanged: (bool v) => setState(() => _alerts = v),
                    ),
                    UndCheckbox(
                      value: _all,
                      tristate: true,
                      label: 'All neighbourhoods',
                      onChanged: (bool? v) => setState(() => _all = v),
                    ),
                    UndCheckbox(
                      value: _digest,
                      label: 'Weekly digest',
                      description: 'A summary every Sunday morning.',
                      onChanged: (bool? v) =>
                          setState(() => _digest = v ?? false),
                    ),
                    Align(
                      alignment: AlignmentDirectional.centerStart,
                      child: UndButton(
                        label: 'Save',
                        loading: _saving,
                        loadingLabel: 'Saving',
                        onPressed: _submit,
                      ),
                    ),
                  ]),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _section(String title, List<Widget> children) {
    return Padding(
      padding: const EdgeInsetsDirectional.only(bottom: UndSpacing.s8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          UndText(title, variant: UndTextVariant.headingMd, headingLevel: 2),
          const SizedBox(height: UndSpacing.s3),
          for (final Widget child in children) ...<Widget>[
            child,
            const SizedBox(height: UndSpacing.s2),
          ],
        ],
      ),
    );
  }

  static String _title(String name) =>
      name.isEmpty ? name : name[0].toUpperCase() + name.substring(1);
}

/// A tiny painted plus or close icon, so the example needs no icon font.
class _StrokeIcon extends StatelessWidget {
  const _StrokeIcon({required this.plus});

  final bool plus;

  @override
  Widget build(BuildContext context) {
    final IconThemeData icon = IconTheme.of(context);
    return CustomPaint(
      size: Size.square(icon.size ?? 20),
      painter: _StrokePainter(
        icon.color ?? const Color(0xFF000000),
        plus: plus,
      ),
    );
  }
}

class _StrokePainter extends CustomPainter {
  _StrokePainter(this.color, {required this.plus});

  final Color color;
  final bool plus;

  @override
  void paint(Canvas canvas, Size size) {
    final Paint p = Paint()
      ..color = color
      ..strokeWidth = size.width / 10
      ..strokeCap = StrokeCap.round;
    final double a = size.width * 0.22;
    final double b = size.width * 0.78;
    final double mid = size.width / 2;
    if (plus) {
      canvas.drawLine(Offset(mid, a), Offset(mid, b), p);
      canvas.drawLine(Offset(a, mid), Offset(b, mid), p);
    } else {
      canvas.drawLine(Offset(a, a), Offset(b, b), p);
      canvas.drawLine(Offset(b, a), Offset(a, b), p);
    }
  }

  @override
  bool shouldRepaint(_StrokePainter old) =>
      old.color != color || old.plus != plus;
}
