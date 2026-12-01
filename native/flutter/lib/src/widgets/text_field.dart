import 'dart:math' as math;

import 'package:flutter/semantics.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../foundation/focus_ring.dart';
import '../foundation/motion.dart';
import '../theme/und_theme.dart';
import '../tokens/tokens.dart';
import 'checkbox.dart' show UndErrorText;

/// A single- or multi-line text input with a visible label.
///
/// Built directly on [EditableText] (no Material), so it brings:
/// - a visible [label] that is also the field's accessible name, the
///   [description] and [errorText] as its hint, required and invalid states
///   in semantics, and an error shown with an icon plus text;
/// - the UND border, accent border and focus ring on focus, a 44 px minimum
///   height, directional padding for RTL and text that scales with the
///   user's text size;
/// - keyboard editing and shortcuts from the ambient
///   `DefaultTextEditingShortcuts` (provided by `WidgetsApp`), plus mouse and
///   touch caret placement and selection.
///
/// v0.1 limitation: no selection handles or copy/paste toolbar by default,
/// because those live in Material and Cupertino. Pass [selectionControls]
/// and [contextMenuBuilder] (inside an [Overlay]) to add your own.
class UndTextField extends StatefulWidget {
  /// Creates a text field.
  const UndTextField({
    super.key,
    required this.label,
    this.controller,
    this.focusNode,
    this.placeholder,
    this.description,
    this.errorText,
    this.enabled = true,
    this.readOnly = false,
    this.isRequired = false,
    this.obscureText = false,
    this.keyboardType,
    this.textInputAction,
    this.autofillHints,
    this.maxLines = 1,
    this.minLines,
    this.maxLength,
    this.inputFormatters,
    this.onChanged,
    this.onSubmitted,
    this.prefix,
    this.suffix,
    this.autofocus = false,
    this.labelVisible = true,
    this.selectionControls,
    this.contextMenuBuilder,
  });

  /// Label text. Always the accessible name; shown above the field unless
  /// [labelVisible] is false.
  final String label;

  /// Optional controller. One is created if omitted.
  final TextEditingController? controller;

  /// Optional focus node.
  final FocusNode? focusNode;

  /// Placeholder shown while empty. Never a substitute for [label].
  final String? placeholder;

  /// Supporting text under the field.
  final String? description;

  /// Error message. Marks the field invalid. Show it on blur or submit, not
  /// on every keystroke.
  final String? errorText;

  /// Whether the field accepts input and focus.
  final bool enabled;

  /// Focusable and selectable but not editable.
  final bool readOnly;

  /// Marks the field as required (visible "*" plus required semantics).
  final bool isRequired;

  /// Hides the text (passwords). Paste and password managers still work.
  final bool obscureText;

  /// Keyboard type.
  final TextInputType? keyboardType;

  /// Keyboard action button.
  final TextInputAction? textInputAction;

  /// Autofill hints (always pass them; WCAG 1.3.5).
  final Iterable<String>? autofillHints;

  /// Maximum lines (1 for single line, null for unlimited).
  final int? maxLines;

  /// Minimum lines.
  final int? minLines;

  /// Maximum length in characters (grapheme clusters are not split).
  final int? maxLength;

  /// Extra input formatters.
  final List<TextInputFormatter>? inputFormatters;

  /// Called on every edit.
  final ValueChanged<String>? onChanged;

  /// Called when the user submits.
  final ValueChanged<String>? onSubmitted;

  /// Widget before the text (icon or text). Decorative unless it has its own
  /// semantics.
  final Widget? prefix;

  /// Widget after the text.
  final Widget? suffix;

  /// Focus on first build.
  final bool autofocus;

  /// Shows the label above the field. When false the label is still the
  /// accessible name.
  final bool labelVisible;

  /// Optional selection handles and toolbar (requires an [Overlay]).
  final TextSelectionControls? selectionControls;

  /// Optional context menu (requires an [Overlay]).
  final EditableTextContextMenuBuilder? contextMenuBuilder;

  @override
  State<UndTextField> createState() => _UndTextFieldState();
}

class _UndTextFieldState extends State<UndTextField>
    implements TextSelectionGestureDetectorBuilderDelegate {
  TextEditingController? _ownController;
  FocusNode? _ownFocusNode;
  late final TextSelectionGestureDetectorBuilder _gestures =
      TextSelectionGestureDetectorBuilder(delegate: this);
  bool _hovered = false;

  TextEditingController get _controller =>
      widget.controller ?? (_ownController ??= TextEditingController());

  FocusNode get _focusNode =>
      widget.focusNode ??
      (_ownFocusNode ??= FocusNode(debugLabel: 'UndTextField'));

  @override
  final GlobalKey<EditableTextState> editableTextKey =
      GlobalKey<EditableTextState>();

  @override
  bool get forcePressEnabled => false;

  @override
  bool get selectionEnabled => widget.enabled;

  @override
  void initState() {
    super.initState();
    _focusNode.addListener(_onFocusChange);
    _focusNode.canRequestFocus = widget.enabled;
    _controller.addListener(_onTextChange);
  }

  @override
  void didUpdateWidget(UndTextField oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.focusNode != widget.focusNode) {
      (oldWidget.focusNode ?? _ownFocusNode)?.removeListener(_onFocusChange);
      _focusNode.addListener(_onFocusChange);
    }
    if (oldWidget.controller != widget.controller) {
      (oldWidget.controller ?? _ownController)?.removeListener(_onTextChange);
      _controller.addListener(_onTextChange);
    }
    _focusNode.canRequestFocus = widget.enabled;
    if (!widget.enabled && _focusNode.hasFocus) {
      _focusNode.unfocus();
    }
  }

  @override
  void dispose() {
    _focusNode.removeListener(_onFocusChange);
    _controller.removeListener(_onTextChange);
    _ownController?.dispose();
    _ownFocusNode?.dispose();
    super.dispose();
  }

  void _onFocusChange() => setState(() {});

  void _onTextChange() {
    if (widget.placeholder != null) {
      setState(() {});
    }
  }

  @override
  Widget build(BuildContext context) {
    final UndThemeData theme = UndTheme.of(context);
    final UndColors c = theme.colors;
    final bool focused = _focusNode.hasFocus && widget.enabled;
    final bool invalid = widget.errorText != null;
    final bool reduced = UndMotionPolicy.reduced(context);
    final BorderRadius radius = BorderRadius.circular(theme.radii.md);
    final UndControl control = theme.control;
    final double minHeight = math.max(control.md, UndFocus.minimumTarget);

    final TextStyle inputStyle = theme
        .textStyle(UndTypography.bodyMd)
        .copyWith(color: widget.enabled ? c.fgDefault : c.fgDisabled);

    final Color borderColor = !widget.enabled
        ? c.borderSubtle
        : invalid
        ? c.statusDangerSolid
        : focused
        ? c.accentSolid
        : widget.readOnly
        ? c.borderSubtle
        : (_hovered ? c.borderControlHover : c.borderControl);
    final Color fill = !widget.enabled || widget.readOnly
        ? c.bgSubtle
        : c.bgSurface;

    final List<String> hintParts = <String>[
      if (widget.description != null) widget.description!,
      if (invalid) 'Error: ${widget.errorText!}',
    ];

    final Widget editable = EditableText(
      key: editableTextKey,
      controller: _controller,
      focusNode: _focusNode,
      style: inputStyle,
      textScaler: MediaQuery.textScalerOf(context),
      cursorColor: c.accentSolid,
      backgroundCursorColor: c.fgSubtle,
      selectionColor: focused ? c.selectionBg : null,
      cursorWidth: 2,
      cursorOpacityAnimates: !reduced,
      readOnly: widget.readOnly || !widget.enabled,
      obscureText: widget.obscureText,
      autocorrect: !widget.obscureText,
      enableSuggestions: !widget.obscureText,
      keyboardType: widget.keyboardType,
      textInputAction: widget.textInputAction,
      autofillHints: widget.enabled ? widget.autofillHints : null,
      maxLines: widget.obscureText ? 1 : widget.maxLines,
      minLines: widget.minLines,
      inputFormatters: <TextInputFormatter>[
        if (widget.maxLength != null)
          LengthLimitingTextInputFormatter(widget.maxLength),
        ...?widget.inputFormatters,
      ],
      onChanged: widget.onChanged,
      onSubmitted: widget.onSubmitted,
      autofocus: widget.autofocus,
      selectionControls: widget.selectionControls,
      contextMenuBuilder: widget.contextMenuBuilder,
      rendererIgnoresPointer: true,
      enableInteractiveSelection: widget.enabled,
      mouseCursor: widget.enabled
          ? SystemMouseCursors.text
          : SystemMouseCursors.forbidden,
    );

    final Widget input = Stack(
      alignment: AlignmentDirectional.centerStart,
      children: <Widget>[
        if (widget.placeholder != null && _controller.text.isEmpty)
          ExcludeSemantics(
            child: Text(
              widget.placeholder!,
              style: inputStyle.copyWith(color: c.fgSubtle),
              maxLines: widget.maxLines,
              overflow: TextOverflow.ellipsis,
            ),
          ),
        editable,
      ],
    );

    final Widget field = Semantics(
      container: true,
      label: widget.label,
      hint: hintParts.isEmpty ? null : hintParts.join('. '),
      isRequired: widget.isRequired ? true : null,
      validationResult: invalid
          ? SemanticsValidationResult.invalid
          : SemanticsValidationResult.none,
      onTap: widget.enabled ? _focusNode.requestFocus : null,
      child: MouseRegion(
        cursor: widget.enabled
            ? SystemMouseCursors.text
            : SystemMouseCursors.forbidden,
        onEnter: (_) => setState(() => _hovered = true),
        onExit: (_) => setState(() => _hovered = false),
        child: _gestures.buildGestureDetector(
          behavior: HitTestBehavior.translucent,
          child: UndFocusRing(
            visible: focused,
            borderRadius: radius,
            child: AnimatedContainer(
              duration: reduced ? Duration.zero : theme.motion.motionHover,
              curve: theme.motion.easeEnter,
              constraints: BoxConstraints(minHeight: minHeight),
              padding: EdgeInsetsDirectional.symmetric(
                horizontal: control.paddingX,
                vertical: UndSpacing.s2,
              ),
              decoration: BoxDecoration(
                color: fill,
                borderRadius: radius,
                border: Border.all(
                  color: borderColor,
                  width: UndBorderWidth.thin,
                ),
              ),
              child: IconTheme.merge(
                data: IconThemeData(color: c.fgMuted, size: UndIconSize.md),
                child: DefaultTextStyle.merge(
                  style: inputStyle.copyWith(color: c.fgMuted),
                  child: Row(
                    children: <Widget>[
                      if (widget.prefix != null) ...<Widget>[
                        widget.prefix!,
                        const SizedBox(width: UndSpacing.s2),
                      ],
                      Expanded(child: input),
                      if (widget.suffix != null) ...<Widget>[
                        const SizedBox(width: UndSpacing.s2),
                        widget.suffix!,
                      ],
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );

    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: <Widget>[
        if (widget.labelVisible) ...<Widget>[
          ExcludeSemantics(
            child: Text.rich(
              TextSpan(
                text: widget.label,
                children: <InlineSpan>[
                  if (widget.isRequired)
                    TextSpan(
                      text: ' *',
                      style: TextStyle(color: c.statusDangerFg),
                    ),
                ],
              ),
              style: theme
                  .textStyle(UndTypography.labelMd)
                  .copyWith(color: widget.enabled ? c.fgDefault : c.fgDisabled),
            ),
          ),
          const SizedBox(height: UndSpacing.s1p5),
        ],
        field,
        if (widget.description != null)
          Padding(
            padding: const EdgeInsetsDirectional.only(top: UndSpacing.s1),
            child: ExcludeSemantics(
              child: Text(
                widget.description!,
                style: theme
                    .textStyle(UndTypography.bodySm)
                    .copyWith(color: c.fgMuted),
              ),
            ),
          ),
        if (invalid) UndErrorText(widget.errorText!),
      ],
    );
  }
}
