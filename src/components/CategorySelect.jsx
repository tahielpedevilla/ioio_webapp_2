import * as Select from "@radix-ui/react-select";
import classnames from "classnames";
import Chevron from "./icons/Chevron";
import { forwardRef, useState } from "react";

const CategorySelect = ({ categories, changeCategoryFilter }) => {
  const [selected, setSelected] = useState(false);
  const onValueChange = (value) => {
    changeCategoryFilter(value);
    setSelected(true);
  };
  return (
    <Select.Root onValueChange={onValueChange} >
      <Select.Trigger
        className={`inline-flex items-center justify-center rounded-full ${selected
          ? "text-[#FFFFFF] bg-[#1B1464]"
          : "text-[#111111] bg-[#1B146414]"} px-4 text-sm leading-none h-[35px] gap-[5px] focus:shadow-black data-[placeholder]:text-[#111111]/70 outline-none`}
        aria-label="Categorias"
      >
        <Select.Value placeholder="Categorías" />
        <Select.Icon >
          <Chevron />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="overflow-hidden bg-white rounded-md shadow-[0px_10px_38px_-10px_rgba(22,_23,_24,_0.35),0px_10px_20px_-15px_rgba(22,_23,_24,_0.2)]">
          <Select.ScrollUpButton className="flex items-center justify-center h-[25px] bg-white text-[#111111] cursor-default">
            <Chevron className="rotate-180" />
          </Select.ScrollUpButton>
          <Select.Viewport className="p-[5px]">
            <Select.Group>
              <SelectItem value="">
                 Ninguna
              </SelectItem>
              {categories.map((category, index) => (
                <SelectItem value={category.indexable_filter} key={index}>
                  {category.translations.name}
                </SelectItem>
              ))}
            </Select.Group>
          </Select.Viewport>
          <Select.ScrollDownButton className="flex items-center justify-center h-[25px] bg-white text-[#111111] cursor-default">
            <Chevron />
          </Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
};

const SelectItem = forwardRef(({ children, className, ...props }, forwardedRef) => {
  return (
    <Select.Item
      className={classnames(
        "text-sm leading-none text-[#111111] rounded-[3px] flex items-center h-[25px] pr-[35px] pl-[25px] relative select-none data-[disabled]:text-gray-400 data-[disabled]:pointer-events-none data-[highlighted]:outline-none data-[highlighted]:bg-[#323BD9] data-[highlighted]:text-white",
        className
      )}
      {...props}
      ref={forwardedRef}
    >
      <Select.ItemText>{children}</Select.ItemText>
      <Select.ItemIndicator className="absolute left-0 w-[25px] inline-flex items-center justify-center">
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.4669 3.72684C11.7558 3.91574 11.8369 4.30308 11.648 4.59198L7.39799 11.092C7.29783 11.2452 7.13556 11.3467 6.95402 11.3699C6.77247 11.3931 6.58989 11.3355 6.45446 11.2124L3.70446 8.71241C3.44905 8.48022 3.43023 8.08494 3.66242 7.82953C3.89461 7.57412 4.28989 7.55529 4.5453 7.78749L6.75292 9.79441L10.6018 3.90792C10.7907 3.61902 11.178 3.53795 11.4669 3.72684Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          ></path>
        </svg>
      </Select.ItemIndicator>
    </Select.Item>
  );
});

export default CategorySelect;
