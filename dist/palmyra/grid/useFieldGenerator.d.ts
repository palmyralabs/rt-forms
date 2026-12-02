import { ColumnFieldOptions } from './base/types';
interface FieldRequest {
    fieldDef: ColumnFieldOptions;
    title?: string;
}
declare const useFieldGenrator: () => {
    getInvalidField: (props: FieldRequest) => import('react').JSX.Element;
    getReactField: (props: FieldRequest, Input: React.FC) => import('react').JSX.Element;
};
export { useFieldGenrator };
export type { FieldRequest };
