import React from "react";
import { Line, Pie } from "@ant-design/plots";

function ChartComponent({ sortedTransactions = [] }) {
  const data = Array.isArray(sortedTransactions)
    ? sortedTransactions.map((item) => ({
        date: item.date,
        amount: item.amount,
      }))
    : [];

  const spendingData = Array.isArray(sortedTransactions)
    ? sortedTransactions.filter((transaction) => transaction.type === "expense")
    : [];

  const finalSpendings = spendingData.reduce((acc, obj) => {
    const key = obj.tag;
    if (!acc[key]) {
      acc[key] = { tag: obj.tag, amount: obj.amount };
    } else {
      acc[key].amount += obj.amount;
    }
    return acc;
  }, {});

  const config = {
    data,
    width: 500,
    autoFit: true,
    xField: "date",
    yField: "amount",
  };

  const spendingConfig = {
    data: Object.values(finalSpendings),
    width: 500,
    angleField: "amount",
    colorField: "tag",
  };

  return (
    <div className="charts-wrapper">
      <div>
        <h2 style={{ marginTop: "0" }}>Your Analytics</h2>
        <Line {...config} />
      </div>
      <div>
        <h2>Your Spendings</h2>
        <Pie {...spendingConfig} />
      </div>
    </div>
  );
}

export default ChartComponent;
