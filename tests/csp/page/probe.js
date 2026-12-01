// Loaded first as a classic script: records every CSP violation on the page,
// including ones raised inside shadow roots (the event is composed).
window.undCspViolations = [];
document.addEventListener(
  'securitypolicyviolation',
  (event) => {
    window.undCspViolations.push({
      directive: event.effectiveDirective || event.violatedDirective,
      blocked: event.blockedURI,
      sample: event.sample,
      source: `${event.sourceFile}:${event.lineNumber}`,
    });
  },
  true,
);
