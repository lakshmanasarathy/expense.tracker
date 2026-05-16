package com.project.expensetracker.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.project.expensetracker.entity.Expense;
import com.project.expensetracker.repository.ExpenseRepository;


@Service
public class ExpenseService {

    @Autowired
    private ExpenseRepository repo;

    public Expense saveExpense(Expense expense) {
        return repo.save(expense);
    }

    public List<Expense> getAllExpenses() {
        return repo.findAll();
    }
    
    public Expense getExpenseById(Long id) {

        return repo.findById(id).orElse(null);
    }

    
    // DELETE EXPENSE
    public void deleteExpense(Long id) {

        repo.deleteById(id);
    }

    
    // UPDATE EXPENSE
    public Expense updateExpense(Long id, Expense updatedExpense) {

        Expense existingExpense = repo.findById(id).orElse(null);

        if(existingExpense != null) {

            existingExpense.setTitle(updatedExpense.getTitle());
            existingExpense.setAmount(updatedExpense.getAmount());
            existingExpense.setCategory(updatedExpense.getCategory());
            existingExpense.setDate(updatedExpense.getDate());

            return repo.save(existingExpense);
        }

        return null;
    }
}