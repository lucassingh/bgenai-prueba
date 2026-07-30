import { SvgIcon, SvgIconProps } from '@mui/material';

type ChatBubbleWingProps = SvgIconProps & {
    pathClassName?: string;
};

const ChatBubbleWing = ({ className, pathClassName, ...props }: ChatBubbleWingProps) => {
    return (
        <SvgIcon
            {...props}
            className={className}
            viewBox="0 0 26 37"
            width="26"
            height="37"
        >
            <path
                className={pathClassName}
                d="M21.843 37.001c3.564 0 5.348-4.309 2.829-6.828L3.515 9.015A12 12 0 0 1 0 .53v36.471h21.843z"
            />
        </SvgIcon>
    );
};

export default ChatBubbleWing;
