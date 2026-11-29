import {
  ToggleButton,
  ToggleButtonGroup as HeroToggleButtonGroup,
  ToggleButtonGroupSeparator,
} from "@heroui/react";

interface Options {
  value: string;
  label: string;
}

interface Props<T extends string> {
  selected: T;
  onChange: (value: T) => void;
  options: Options[];
}

export function ToggleButtonGroup<T extends string>({
  onChange,
  selected,
  options,
}: Props<T>) {
  return (
    <HeroToggleButtonGroup
      isDetached
      className="flex-wrap"
      selectedKeys={[selected]}
      onSelectionChange={(value) => {
        const next = Array.from(value)[0] as T;

        if (next) onChange(next);
      }}
    >
      {options.map(({ label, value }, index) => (
        <ToggleButton key={value} aria-label={label} id={value}>
          {index > 0 && <ToggleButtonGroupSeparator />}
          {label}
        </ToggleButton>
      ))}
    </HeroToggleButtonGroup>
  );
}
