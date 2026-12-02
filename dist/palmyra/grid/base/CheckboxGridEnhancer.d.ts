import { IReactTanstackTable, ITableOptions } from '@palmyralabs/rt-forms';
import { ColumnDef, RowData } from '@tanstack/react-table';
import { MutableRefObject } from 'react';
interface IGridEnhancer {
    getTableOptions: () => ITableOptions;
    getTableRef: () => MutableRefObject<IReactTanstackTable>;
    preProcessColumns: (columnDefs: ColumnDef<RowData, any>[]) => any;
    getSelectedIds: () => any;
    getSelectedRows: () => any[];
    isSelectAllPages: () => boolean;
    resetSelectAll: () => void;
}
declare const CheckboxGridEnhancer: () => IGridEnhancer;
export { CheckboxGridEnhancer };
export type { IGridEnhancer };
