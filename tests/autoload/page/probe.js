// Classic script, runs first: records CSP violations (composed, so shadow
// roots too) and console output the runner checks.
window.undCspViolations = [];
document.addEventListener(
  'securitypolicyviolation',
  (event) => {
    window.undCspViolations.push({
      directive: event.effectiveDirective || event.violatedDirective,
      blocked: event.blockedURI,
      source: `${event.sourceFile}:${event.lineNumber}`,
    });
  },
  true,
);
