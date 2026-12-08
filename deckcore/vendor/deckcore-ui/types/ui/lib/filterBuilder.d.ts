/** Pure filter tree contracts, immutable normalization and local row evaluation. */
/** Supported comparisons shared by the editor and evaluator. */
export type FdFilterOperator = 'eq' | 'neq' | 'contains' | 'not_contains' | 'starts_with' | 'gt' | 'gte' | 'lt' | 'lte' | 'in' | 'is_empty' | 'not_empty';
/** Editor controls supported by a field definition. */
export type FdFilterFieldType = 'text' | 'number' | 'select' | 'date';
/** A typed choice for a select field. */
export interface FdFilterFieldOption {
    label: string;
    value: string | number;
    disabled?: boolean;
}
/** Public field metadata; keys address own properties of a row. */
export interface FdFilterFieldDef {
    key: string;
    label: string;
    type: FdFilterFieldType;
    options?: readonly FdFilterFieldOption[];
}
/** One editable predicate. Incomplete predicates are ignored during evaluation. */
export interface FdFilterCondition {
    kind: 'rule';
    id: string;
    field: string;
    operator: FdFilterOperator;
    value: unknown;
}
/** An AND/OR branch containing rules or further branches. */
export interface FdFilterGroup {
    kind: 'group';
    id: string;
    logic: 'and' | 'or';
    children: FdFilterNode[];
}
/** A recursive filter tree node. */
export type FdFilterNode = FdFilterCondition | FdFilterGroup;
/** Create an independent editable rule, optionally initialized from field metadata. */
export declare function createFilterRule(field?: string | FdFilterFieldDef, operator?: FdFilterOperator, value?: unknown): FdFilterCondition;
/** Create a group without retaining mutable references to its child tree. */
export declare function createFilterGroup(logic?: 'and' | 'or', children?: FdFilterNode[]): FdFilterGroup;
/** Return a fresh list of comparisons appropriate for the chosen control type. */
export declare function operatorsForFieldType(type: FdFilterFieldType): FdFilterOperator[];
/** Empty/not-empty comparisons operate without an operand. */
export declare function operatorNeedsValue(operator: FdFilterOperator): boolean;
/** Copy a tree for submission, dropping unfinished rules and empty nested groups. */
export declare function normalizeFilterGroup(group: FdFilterGroup): FdFilterGroup;
/** Count usable predicates; zero and false are valid operands. */
export declare function countActiveFilterRules(group: FdFilterGroup): number;
/** Evaluate a nested tree; unfinished rules and empty groups impose no restriction. */
export declare function evaluateFilterGroup(row: Record<string, unknown>, group: FdFilterGroup): boolean;
