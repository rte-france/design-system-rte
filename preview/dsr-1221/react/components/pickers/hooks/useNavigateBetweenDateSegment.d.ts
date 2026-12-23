import { DateSegmentEnum } from '../../../../../core';
export declare const useNavigateBetweenDateSegment: (initialSegment?: DateSegmentEnum) => {
    moveToNextSegment: () => void;
    moveToPreviousSegment: () => void;
    setActiveDateSegment: (segment: DateSegmentEnum) => void;
    activeDateSegment: DateSegmentEnum;
    prevSegment: DateSegmentEnum;
    nextSegment: DateSegmentEnum;
};
