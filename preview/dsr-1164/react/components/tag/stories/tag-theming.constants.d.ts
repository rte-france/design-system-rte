import { TagColor, TagStatus } from '../../../../../core/components/tag/tag.interface';
interface TagThemingStatusExample {
    status: TagStatus;
    label: string;
    compactSpacing?: boolean;
}
interface TagThemingStatusColumn {
    key: TagStatus;
    examples: readonly TagThemingStatusExample[];
}
interface TagThemingDecorativeExample {
    color: TagColor;
    label: string;
    iconName: string;
}
export declare const tagThemingStatusColumns: readonly TagThemingStatusColumn[];
export declare const tagThemingDecorativeRows: readonly (readonly TagThemingDecorativeExample[])[];
export {};
