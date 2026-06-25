export default function MedicineTable() {
  const medicines = [
    {
      name: "Paracetamol",
      type: "Tablet",
      price: "$5.00",
    },
    {
      name: "Amoxicillin",
      type: "Capsule",
      price: "$8.50",
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-4 text-left">
              Medicine Name
            </th>
            <th className="p-4 text-left">
              Type
            </th>
            <th className="p-4 text-left">
              Price
            </th>
          </tr>
        </thead>

        <tbody>
          {medicines.map((item, index) => (
            <tr
              key={index}
              className="border-t"
            >
              <td className="p-4">
                {item.name}
              </td>

              <td className="p-4">
                {item.type}
              </td>

              <td className="p-4">
                {item.price}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}