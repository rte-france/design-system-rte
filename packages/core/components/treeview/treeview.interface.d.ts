import { TreeviewItemProps } from "./treeview-item.interface";

export interface TreeviewProps {
  items: TreeviewItemProps[];
  isCompact?: boolean;
  selectedId?: string;
  onSelectionChange?: (id: string) => void;
  onCheckedIdsChange?: (checkedIds: string[]) => void;
  selectedPath?: string;
  hasCheckbox?: boolean;
  id?: string;
}
