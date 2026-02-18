// src/features/books/hooks/useBooks.js
// কাজ: Books CRUD operations — Create, Read, Update, Delete

import { useState, useEffect } from 'react';
import { supabase } from '../../../lib/supabase';

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // সব Books fetch করুন
  const fetchBooks = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBooks(data || []);

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // নতুন Book যোগ করুন
  const addBook = async (bookData) => {
    try {
      setIsLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('books')
        .insert([bookData])
        .select()
        .single();

      if (error) throw error;
      
      // Local state update করুন
      setBooks([data, ...books]);
      return { success: true };

    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Book Update করুন
  const updateBook = async (id, bookData) => {
    try {
      setIsLoading(true);
      setError(null);

      const { error } = await supabase
        .from('books')
        .update(bookData)
        .eq('id', id);

      if (error) throw error;
      
      // Local state update করুন
      setBooks(books.map(book => 
        book.id === id ? { ...book, ...bookData } : book
      ));
      return { success: true };

    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Book Delete করুন
  const deleteBook = async (id) => {
    try {
      setIsLoading(true);
      setError(null);

      const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      // Local state update করুন
      setBooks(books.filter(book => book.id !== id));
      return { success: true };

    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Component load হলেই books fetch করুন
  useEffect(() => {
    fetchBooks();
  }, []);

  return { 
    books, 
    isLoading, 
    error, 
    addBook, 
    updateBook, 
    deleteBook,
    refetch: fetchBooks 
  };
}