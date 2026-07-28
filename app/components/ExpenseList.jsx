"use client";
import { MoreHorizontalIcon, Check, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TOAST_MESSAGES } from "../string/string";
import { formatDate } from "../utility/formatDate";

import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";
import { Inbox } from "lucide-react";

import ConfirmationBox from "./ConfirmationBox";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getExpense,
  deleteExpense,
  updateExpense,
} from "../gateways/expensecalls";
import Loader from "./Loader";

export function ExpenseList() {
  const [editingId, setEditingId] = useState(null);

  const [editData, setEditData] = useState({
    name: "",
    amount: "",
    category: "",
    date: "",
  });

  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedExpenseId, setSelectedExpenseId] = useState(null);

  const searchParams = useSearchParams();

  const filters = {
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "",
    date: searchParams.get("date") || "",
    from: searchParams.get("from") || "",
    to: searchParams.get("to") || "",
  };
  const { data, isLoading, error } = useQuery({
    queryKey: ["user-data", filters],
    queryFn: () => getExpense(filters),
  });

  //editing data

  const handleEdit = (item) => {
    setEditingId(item.id);

    setEditData({
      name: item.name,
      amount: item.amount,
      category: item.category,
      date: item.date,
    });
  };

  //saving edited data

  const handleSave = (id) => {
    console.log(editData);

    updateMutation.mutate({
      id,
      ...editData,
    });

    setEditingId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  //deleting expense
  const queryClient = useQueryClient();

  //handling delete click

  const handleDeleteClick = (id) => {
    setSelectedExpenseId(id);
    setOpenDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!selectedExpenseId) return;

    deleteMutation.mutate(selectedExpenseId);

    setOpenDeleteModal(false);
    setSelectedExpenseId(null);
  };

  //mutations

  const deleteMutation = useMutation({
    mutationFn: deleteExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["user-data"],
        queryKey: ["dashboard"],
      });

      toast.success(TOAST_MESSAGES.EXPENSE_DELETED);
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["user-data"],
        queryKey: ["dashboard"],
        
        
      });

      toast.success(TOAST_MESSAGES.EXPENSE_UPDATED);
    },
  });

  console.log("data of get", data);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="w-full flex justify-center mt-10">
      <div className="w-[90%] rounded-xl border bg-white shadow-lg overflow-hidden">
        {/* Fixed Header */}
        <Table>
          <TableHeader className="bg-green-700">
            <TableRow>
              <TableHead className="w-[28%] text-white font-semibold">
                Expense Name
              </TableHead>

              <TableHead className="w-[15%] text-white font-semibold">
                Amount
              </TableHead>

              <TableHead className="w-[22%] text-white font-semibold">
                Date
              </TableHead>

              <TableHead className="w-[20%] text-white font-semibold">
                Category
              </TableHead>

              <TableHead className="w-[15%] text-right text-white font-semibold">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
        </Table>

        {/* Scrollable Body */}
        <div className="max-h-[400px] overflow-y-auto overflow-hidden">
          <Table>
            <TableBody>
              {data?.data?.length > 0 ? (
                data.data.map((expense) => (
                  <TableRow
                    key={expense.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {/* Expense Name */}
                    <TableCell className="w-[28%] font-medium">
                      {editingId === expense.id ? (
                        <input
                          name="name"
                          value={editData.name}
                          onChange={handleChange}
                          className="border rounded-md px-2 py-1 w-full"
                        />
                      ) : (
                        expense.name
                      )}
                    </TableCell>

                    {/* Amount */}
                    <TableCell className="w-[15%]">
                      {editingId === expense.id ? (
                        <input
                          name="amount"
                          value={editData.amount}
                          onChange={handleChange}
                          className="border rounded-md px-2 py-1 w-full"
                        />
                      ) : (
                        expense.amount
                      )}
                    </TableCell>

                    {/* Date */}
                    <TableCell className="w-[22%]">
                      {editingId === expense.id ? (
                        <input
                          type="date"
                          name="date"
                          value={editData.date.slice(0, 10)}
                          onChange={handleChange}
                          className="border rounded-md px-2 py-1 w-full"
                        />
                      ) : (
                        formatDate(expense.date)
                      )}
                    </TableCell>

                    {/* Category */}
                    <TableCell className="w-[20%]">
                      {editingId === expense.id ? (
                        <select
                          name="category"
                          value={editData.category}
                          onChange={handleChange}
                          className="border rounded-md px-2 py-1 w-full"
                        >
                          <option value="">Select Category</option>
                          <option value="Food & Dining">Food & Dining</option>
                          <option value="Groceries">Groceries</option>
                          <option value="Transportation">Transportation</option>
                          <option value="Shopping">Shopping</option>
                          <option value="Entertainment">Entertainment</option>
                          <option value="Healthcare">Healthcare</option>
                          <option value="Travel">Travel</option>
                          <option value="Education">Education</option>
                          <option value="Utilities">Utilities</option>
                          <option value="Rent">Rent</option>
                          <option value="Others">Others</option>
                        </select>
                      ) : (
                        expense.category
                      )}
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="w-[15%] text-right">
                      {editingId === expense.id ? (
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleSave(expense.id)}
                          >
                            <Check className="h-5 w-5 text-green-600" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setEditingId(null);
                              setEditData({
                                name: "",
                                amount: "",
                                category: "",
                                date: "",
                              });
                            }}
                          >
                            <X className="h-5 w-5 text-red-600" />
                          </Button>
                        </div>
                      ) : (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontalIcon className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => handleEdit(expense)}
                            >
                              Edit
                            </DropdownMenuItem>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => handleDeleteClick(expense.id)}
                            >
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-72">
                    <div className="flex flex-col items-center justify-center gap-3 text-muted-foreground">
                      <Inbox className="h-16 w-16 text-gray-400" />
                      <h3 className="text-lg font-semibold">
                        No records found
                      </h3>
                      <p className="text-sm text-gray-500">
                        Try changing your filters or add a new expense.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      <ConfirmationBox
        open={openDeleteModal}
        onOpenChange={setOpenDeleteModal}
        title={TOAST_MESSAGES.DELETE_EXPENSE_TITLE}
        description={TOAST_MESSAGES.DELETE_EXPENSE_CONFIRMATION}
        confirmText={TOAST_MESSAGES.CONFIRMATION_YES}
        cancelText={TOAST_MESSAGES.CONFIRMATION_NO}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
