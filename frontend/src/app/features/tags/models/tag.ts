import { TagType } from '../consts/tag-type.const';

export interface Tag {
  id?: string | number;
  label: string;
  color: string;
  type: TagType;
}
