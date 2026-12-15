# ADR: architecture assessment of 手册仓库

Status: maintained by cleararch. Sections 1-3 are regenerated from the code on every check; section 4 holds the decisions agents and people recorded with arch_record_decision.

## 1. Context

52 rules assessed: info 21, n/a 3, pass 21, review 5, warn 2.

## 2. Results

| Rule | Kind | Status | Finding |
|---|---|---|---|
| DEP-01 | auto | pass | dependencies point inward |
| DEP-02 | auto | pass | no dependency cycles |
| DEP-03 | auto | pass | no outward dependency; control flow outward goes through inner interfaces |
| DEP-04 | auto | pass | inner layers do not construct outer types |
| DEP-05 | auto | pass | inner layers use no forbidden libraries |
| DEP-06 | measure | info | inner layers depend on abstractions or entities |
| DEP-07 | auto | pass | no signature in an inner layer uses an outer-layer type |
| DEP-08 | auto | pass | public entries are respected |
| DEP-09 | auto | pass | adapters do not depend on frameworks implementations |
| DEP-10 | auto | pass | no framework base classes or annotations inside |
| DEP-11 | semantic | review | judged per change; see section 4 |
| CMP-01 | semantic | review | judged per change; see section 4 |
| CMP-02 | measure | info | not enough commit history to measure change coupling |
| CMP-03 | measure | info | no interface has 8 or more methods |
| CMP-04 | measure | warn | release metadata: package.json |
| CMP-05 | measure | info | 0 components; toward CCP (split by change) |
| CMP-06 | semantic | review | judged per change; see section 4 |
| MET-01 | auto | pass | dependencies point at more stable components |
| MET-02 | measure | info | stability and abstractness per component |
| MET-03 | auto | pass | every component has D <= 0.3 |
| MET-04 | measure | info | no component has both I and A |
| MET-05 | auto | pass | no changing component in the zone of pain |
| MET-06 | auto | pass | no component in the zone of uselessness |
| MET-07 | measure | info | no saved release metrics yet (saved automatically at tagged commits) |
| CLS-01 | semantic | review | judged per change; see section 4 |
| CLS-02 | auto | pass | no type switches in inner layers |
| CLS-03 | semantic | review | judged per change; see section 4 |
| CLS-04 | measure | info | no module-level or static mutable state in inner layers |
| STR-01 | measure | info | 0 of 0 component names are technical rather than business terms |
| STR-02 | auto | pass | 0 components declare a public entry; none is bypassed |
| STR-03 | measure | info | no build targets found; boundaries are not enforced by the build |
| STR-04 | auto | pass | every source file belongs to a component |
| BND-01 | measure | info | view and driver files are thin |
| BND-02 | semantic | review | judged per change; see section 4 |
| BND-03 | auto | pass | no SQL text in inner layers (ORM libraries are checked by DEP-05) |
| BND-04 | measure | info | main holds 0 types and 0 branches |
| BND-05 | measure | info | 0 partial boundaries (interface and its only implementations in one component) |
| TST-01 | auto | pass | production code does not depend on tests |
| TST-02 | measure | warn | no test files found |
| TST-03 | measure | info | 0 test references to component internals, 0 tests coupled to 8 or more production files |
| TST-04 | auto | pass | no test-support code inside production components |
| TST-05 | measure | info | 0 inner components have no tests; 0 platform ties in inner layers |
| EMB-01 | auto | n/a | no hardware or platform layer detected |
| EMB-02 | auto | n/a | no hardware or platform layer detected |
| EMB-03 | auto | pass | no platform conditionals in inner layers |
| EMB-04 | auto | n/a | no hardware or platform layer detected |
| DEC-01 | measure | info | architecture debt: 0 baselined problems, 0 exceptions |
| DEC-02 | measure | info | external libraries per layer; inner layers use 0 |
| DEC-03 | measure | info | change rate per component (boundaries belong between different rates) |
| DEC-04 | measure | info | 0 interfaces are neither implemented nor used; 0 have one implementation; 0 are used but implemented structurally or not at all |
| DEC-05 | measure | info | 1 deployable units found |
| DEC-06 | measure | info | decoupling mode: source-level (one deployable) |

## 3. Metrics and features for decisions without a single answer

### DEP-03

no outward dependency; control flow outward goes through inner interfaces

```json
{
  "inner_abstractions": 0,
  "inner_abstractions_implemented_outside": 0,
  "outward_dependencies": 0
}
```

### DEP-06

inner layers depend on abstractions or entities

```json
{
  "cross_component_dependencies_from_inner_layers": 0,
  "on_concrete_only": 0
}
```

### CMP-02

not enough commit history to measure change coupling

```json
{
  "co_changing_pairs": 0,
  "pairs_across_components": 0,
  "pairs_within_components": 0,
  "window_days": 90
}
```

### CMP-03

no interface has 8 or more methods

```json
{
  "interfaces": 0,
  "max_methods": 0,
  "wide_interfaces": 0
}
```

### CMP-04

release metadata: package.json

```json
{
  "change_log": false,
  "found": [
    "package.json"
  ],
  "version_file": true
}
```
- To decide: If other projects reuse this code, add a version and a change log.

### CMP-05

0 components; toward CCP (split by change)

```json
{
  "co_changes": 0,
  "components": 0,
  "cross_component_co_changes": 0,
  "files_per_component": {}
}
```

### MET-02

stability and abstractness per component

```json
{}
```

### MET-04

no component has both I and A

```json
{
  "mean": null,
  "outliers": [],
  "variance": null
}
```

### MET-07

no saved release metrics yet (saved automatically at tagged commits)

```json
{
  "saved": []
}
```

### CLS-04

no module-level or static mutable state in inner layers

### STR-01

0 of 0 component names are technical rather than business terms

```json
{
  "component_names": [],
  "technical": [],
  "technical_ratio": 0
}
```

### STR-02

0 components declare a public entry; none is bypassed

```json
{
  "components": 0,
  "components_with_public_entry": []
}
```

### STR-03

no build targets found; boundaries are not enforced by the build

```json
{
  "targets": 0
}
```

### BND-01

view and driver files are thin

### BND-04

main holds 0 types and 0 branches

```json
{
  "branches": 0,
  "main_files": 0,
  "types": 0
}
```

### BND-05

0 partial boundaries (interface and its only implementations in one component)

### TST-02

no test files found

```json
{
  "test_files": 0,
  "test_only_inner_layers": 0,
  "tests_through_outer_layers": 0
}
```

### TST-03

0 test references to component internals, 0 tests coupled to 8 or more production files

```json
{
  "tests_coupled_to_many_files": 0,
  "tests_using_internals": 0
}
```

### TST-05

0 inner components have no tests; 0 platform ties in inner layers

```json
{
  "inner_components": [],
  "platform_ties_in_inner": 0,
  "without_tests": []
}
```

### DEC-01

architecture debt: 0 baselined problems, 0 exceptions

```json
{
  "baseline_debt": 0,
  "exceptions": 0,
  "expired_exceptions": 0
}
```

### DEC-02

external libraries per layer; inner layers use 0

```json
{}
```

### DEC-03

change rate per component (boundaries belong between different rates)

```json
{
  "commits_per_component": {},
  "window_days": 90
}
```

### DEC-04

0 interfaces are neither implemented nor used; 0 have one implementation; 0 are used but implemented structurally or not at all

```json
{
  "interfaces": 0,
  "unused": 0,
  "used_without_explicit_implementation": 0,
  "with_one_explicit_implementation": 0
}
```

### DEC-05

1 deployable units found

```json
{
  "deployable_units": [
    "."
  ]
}
```

### DEC-06

decoupling mode: source-level (one deployable)

```json
{
  "build_targets": 0,
  "components": 0,
  "decoupling_mode": "source-level (one deployable)"
}
```

## 4. Recorded decisions

None yet. Agents record conclusions for review items with arch_record_decision.
