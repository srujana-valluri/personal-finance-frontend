import { useState } from "react";
import API from "../services/api";

const IncomeForm = ({ user_id, refresh }) => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/transactions/add", {
      user_id,
      type: "income",
      amount,
      category,
      date: new Date().toISOString().split("T")[0],
    });

    setAmount("");
    setCategory("");
    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded">
      <h2 className="font-bold mb-2">Add Income</h2>
      <input
        className="border p-2 w-full mb-2"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <input
        className="border p-2 w-full mb-2"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <button className="bg-green-500 text-white px-3 py-1 rounded">
        Add
      </button>
    </form>
  );
};

export default IncomeForm;