type ArrowLeftIconProps = React.SVGProps<SVGSVGElement> & {
    size?: number | string;
};

const ArrowLeftIcon = ({size = 20, ...props}: ArrowLeftIconProps) => {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            width={size}
            height={size}
            {...props}
        >
            <path
                fill="currentColor"
                d="M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z"
            />
        </svg>
    );
};

export default ArrowLeftIcon;