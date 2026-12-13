# atto-arch-verifier

Independent graph analysis, architectural constraint verification and proof certificates for AttoLang. Consumes the canonical versioned IR owned by [atto-arch](https://github.com/atto-lang/atto-arch); never defines a competing IR.

## Responsibilities

- Reachability, forbidden paths, required intermediaries and graph closure.
- Placement, capability, topic/transport and cardinality constraints.
- Conservative treatment of incomplete compiler extraction and unknown external edges.
- Machine-readable diagnostics and checkable evidence for atto-deploy and atto-fleet.
- Independent proof checking with atto-formal-models; proofs over a supplied graph do not establish runtime enforcement or compiler extraction completeness.

Language authority: [atto-spec](https://github.com/atto-lang/atto-spec). Follow [organization governance](https://github.com/atto-lang/.github/blob/main/AGENTS.md).

Status: repository scope initialized; algorithms, certificates and compiler integration are not yet certified.
