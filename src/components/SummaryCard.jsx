const SummaryCard = ({ title, amount }) => {
  return (
    <div className="bg-white shadow p-4 rounded text-center">
      <h2 className="text-lg">{title}</h2>
      <p className="text-2xl font-bold">₹ {amount}</p>
    </div>
  );
};

export default SummaryCard;