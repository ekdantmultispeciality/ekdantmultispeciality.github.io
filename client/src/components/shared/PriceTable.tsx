import { formatRange, type Price } from "@/lib/prices";

const PriceTable = ({ prices }: { prices: Price[] }) => (
  <>
    <table className="w-full text-left border border-gray-200">
      <thead className="bg-primary/5 text-gray-900">
        <tr>
          <th scope="col" className="p-3 font-semibold">Treatment</th>
          <th scope="col" className="p-3 font-semibold">Price range</th>
        </tr>
      </thead>
      <tbody>
        {prices.map((price) => (
          <tr key={price.treatment} className="border-t border-gray-200 text-gray-700">
            <th scope="row" className="p-3 font-normal">{price.treatment}</th>
            <td className="p-3">
              {formatRange(price)}
              {price.unit && <span className="text-gray-500"> {price.unit}</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-sm text-gray-500 mt-3">
      Your cost depends on your case. We give you an estimate before treatment starts.
    </p>
  </>
);

export default PriceTable;
