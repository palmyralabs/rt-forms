import { CSSProperties, ReactNode } from 'react';
interface FormGroupIcons {
    collapsed?: ReactNode;
    expanded?: ReactNode;
}
interface FormGroupProps {
    title?: string;
    titleIcon?: ReactNode;
    description?: string;
    headerContent?: any;
    collapsible?: boolean;
    defaultCollapsed?: boolean;
    borderless?: boolean;
    icons?: FormGroupIcons;
    className?: string;
    style?: CSSProperties;
    headerClassName?: string;
    titleClassName?: string;
    bodyClassName?: string;
    bodyStyle?: CSSProperties;
    children: React.ReactNode;
}
declare const FormGroup: React.FC<FormGroupProps>;
export { FormGroup };
export type { FormGroupProps, FormGroupIcons };
