// `import UndUI` also gives you the generated tokens (UndTheme, UndTypography, UndSpacing, ...).
@_exported import UndUITokens

/// Package metadata.
public enum UndUI {
    /// Version of this Swift package.
    public static let version = "0.4.0"

    /// Component spec version this package implements (see specs/ in the monorepo).
    public static let specVersion = "0.1.0"

    /// Version of the generated tokens it was built against.
    public static let tokensVersion = UndTokens.version
}
