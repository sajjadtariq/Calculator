const ThemeButton = ({ value, handleClick, buttonColor, textColor = "text-white" }) => {
    return (
        <button
            onClick={handleClick}
            className={`
        ${buttonColor} 
        ${textColor}
        rounded-full 
        w-full 
        aspect-square 
        text-2xl 
        sm:text-3xl 
        font-light
        flex 
        items-center 
        justify-center
        transition-all 
        duration-200 
        hover:opacity-80 
        active:scale-95
        shadow-lg
      `}
        >
            {value}
        </button>
    )
}

export default ThemeButton