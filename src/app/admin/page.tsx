const cards = [
  {
    title: "تعداد جشنواره‌ها",
    value: "12",
  },
  {
    title: "دسته‌بندی‌ها",
    value: "5",
  },
  {
    title: "کاربران",
    value: "340",
  },
];

export default function DashboardPage() {
  return (
    <div>

      <div className="mb-10">
        <h1 className="text-3xl font-black text-gray-900">
          داشبورد
        </h1>

        <p className="text-gray-400 mt-2">
          مدیریت اطلاعات و جشنواره‌ها
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">

        {cards.map((card) => (
          <div
            key={card.title}
            className="
            bg-white
            rounded-3xl
            p-7
            shadow-[0_10px_30px_rgba(0,0,0,0.05)]
            hover:shadow-[0_15px_40px_rgba(95,74,254,0.12)]
            transition-all duration-300
          "
          >
            <p className="text-gray-400 text-sm mb-3">
              {card.title}
            </p>

            <h2 className="text-4xl font-black text-[#5F4AFE]">
              {card.value}
            </h2>
          </div>
        ))}

      </div>

    </div>
  );
}
