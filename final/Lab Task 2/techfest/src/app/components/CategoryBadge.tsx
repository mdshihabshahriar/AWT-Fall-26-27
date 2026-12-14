import type { EventCategory } from "../data";

type CategoryBadgeProps = {
  category: EventCategory;
};

const badgeColors: Record<EventCategory, string> = {
  Coding: "bg-purple-100 text-purple-700",
  Workshop: "bg-teal-100 text-teal-700",
  Showcase: "bg-orange-100 text-orange-700",
};

const CategoryBadge = ({ category }: CategoryBadgeProps) => {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${badgeColors[category]}`}
    >
      {category}
    </span>
  );
};

export default CategoryBadge;
