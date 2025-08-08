
"use client";

export default function Description({ data, handleData }) {
  const handleChange = (e) => {
    handleData("description", e.target.value);
  };

  return (
    <section className="flex-1 flex flex-col gap-3 bg-white border border-gray-100 p-4 rounded-xl h-full">
      <h1 className="font-semibold">Description</h1>
      <textarea
        className="w-full h-full min-h-[150px] p-2 border border-gray-300 rounded resize-y"
        placeholder="Enter your content here..."
        value={data?.description || ""}
        onChange={handleChange}
      />
    </section>
  );
}
