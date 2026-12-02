import { IEndPoint, StoreFactory, StoreOptions } from '@palmyralabs/palmyra-wire';
import { RefObject } from 'react';
import { IAclAPIEditor, NestedAPIPermission } from './types';
interface PalmyraAclEditorProps {
    groupId: string;
    endPoint?: IEndPoint;
    storeFactory?: StoreFactory<any, StoreOptions>;
    editorRef?: RefObject<IAclAPIEditor>;
}
declare const useAclAPIEditor: (props: PalmyraAclEditorProps) => {
    aclData: any;
    editorRef: RefObject<IAclAPIEditor>;
    refresh: () => Promise<NestedAPIPermission[]>;
    saveData: () => Promise<any>;
    isLoading: boolean;
    isSaving: boolean;
    error: any;
};
export { useAclAPIEditor };
