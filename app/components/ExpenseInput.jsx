"use client";
import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createExpense } from "../gateways/expensecalls";
import { toast } from "sonner";

const ExpenseInput = () => {
  const [form, setForm] = useState({
    name: "",
    amount: "",
    category: "",
    date: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createExpense,

    onSuccess: () => {
      toast.success("Expense created Successfukky");
      queryClient.invalidateQueries({
        queryKey: ["user-data"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });

      setForm({
        name: "",
        amount: "",
        category: "",
        date: "",
      });
    },

    onError: (error) => {
      console.log(error.message);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(form.amount) <= 0) {
      toast.error(TOAST_MESSAGES.INCORRECT_AMOUNT_ADDED);
      return;
    }

    mutation.mutate(form);
  };
  return (
    <div className="w-[90%] m-auto ">
      <div className="w-full rounded-lg border border-gray-200 bg-white p-2 shadow-sm">
        <form
          className="flex flex-col gap-4 md:flex-row md:items-center"
          onSubmit={handleSubmit}
        >
          {/* Expense Name */}
          <input
            type="text"
            placeholder="Expense Name"
            name="name"
            value={form.name}
            required
            onChange={handleChange}
            className="h-11 flex-1 rounded-md border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          {/* Amount */}
          <input
            type="number"
            placeholder="Amount"
            name="amount"
            value={form.amount}
            required
            onChange={handleChange}
            className="h-11 w-full md:w-44 rounded-md border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          {/* Category */}
          <select
            className="h-11 w-full md:w-52 rounded-md border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            name="category"
            value={form.category}
            required
            onChange={handleChange}
          >
            <option value="">Select Category</option>
            <option>Food & Dining</option>
            <option>Groceries</option>
            <option>Transportation</option>
            <option>Shopping</option>
            <option>Entertainment</option>
            <option>Healthcare</option>
            <option>Travel</option>
            <option>Education</option>
            <option>Utilities</option>
            <option>Rent</option>
            <option>Others</option>
          </select>

          {/* Date */}
          <input
            type="date"
            name="date"
            value={form.date}
            required
            onChange={handleChange}
            className="h-11 w-full md:w-44 rounded-md border border-gray-300 px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          {/* Button */}
          <button
            type="submit"
            className="h-11 whitespace-nowrap rounded-md bg-green-600 px-6 text-sm font-medium text-white transition hover:bg-green-700 active:scale-95"
          >
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
};

export default ExpenseInput;
