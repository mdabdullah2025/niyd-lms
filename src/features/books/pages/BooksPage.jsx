import { useState } from 'react';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import PageHeader from '../../../components/layout/PageHeader';
import { Card, Button, Input, Badge, Spinner } from '../../../components/ui';
import BookForm from '../components/BookForm';
import { useBooks } from '../hooks/useBooks';

export default function BooksPage() {
  const { books, isLoading, addBook, updateBook, deleteBook } = useBooks();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form Submit
  const handleFormSubmit = async (formData) => {
  console.log('🎯 handleFormSubmit called!'); // Debug
  console.log('📝 Form data:', formData); // Debug
  
  if (editingBook) {
    console.log('✏️ Updating book...'); // Debug
    const result = await updateBook(editingBook.id, formData);
    console.log('Result:', result); // Debug
    if (result.success) {
      setIsFormOpen(false);
      setEditingBook(null);
    }
  } else {
    console.log('➕ Adding new book...'); // Debug
    const result = await addBook(formData);
    console.log('Result:', result); // Debug
    if (result.success) {
      setIsFormOpen(false);
    }
  }
};
// ```

// ---

// ## তারপর আবার Test করুন:
// ```
// ১. Save করুন
// ২. Form fill করুন
// ৩. Submit করুন
// ৪. Console দেখুন — এবার অনেক log আসবে!

  // Edit Button Click
  const handleEdit = (book) => {
    setEditingBook(book);
    setIsFormOpen(true);
  };

  // Delete Button Click
  const handleDelete = async (id) => {
    if (window.confirm('আপনি কি নিশ্চিত এই বইটি মুছে ফেলতে চান?')) {
      await deleteBook(id);
    }
  };

  // Search Filter
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Books"
        subtitle={`মোট ${books.length}টি বই রয়েছে`}
        action={
          <Button
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => {
              setEditingBook(null);
              setIsFormOpen(true);
            }}
          >
            নতুন বই যোগ করুন
          </Button>
        }
      />

      {/* Search */}
      <Card className="p-4 mb-6">
        <Input
          leftIcon={<Search className="h-4 w-4" />}
          placeholder="বইয়ের নাম বা লেখক খুঁজুন..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Card>

      {/* Books Table */}
      <Card className="overflow-hidden">
  {isLoading ? (
    <div className="p-12 flex justify-center">
      <Spinner />
    </div>
  ) : filteredBooks.length === 0 ? (
    <div className="p-12 text-center text-gray-500">
      {searchTerm ? '🔍 কোনো বই পাওয়া যায়নি' : '📚 এখনো কোনো বই যোগ করা হয়নি'}
    </div>
  ) : (
    <div className="h-[calc(100vh-450px)] overflow-y-auto">
{/* ```

---

## এটা কী করবে?
```
✅ Screen height থেকে 450px বাদ দিয়ে বাকিটা table এর জন্য
✅ বড় screen এ অনেক বেশি height পাবে
✅ ছোট screen এ adjust হবে
✅ সবসময় scroll থাকবে যদি content বেশি হয় */}
      <table className="w-full">
        <thead className="bg-gray-50 border-b sticky top-0 z-10">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              বইয়ের নাম
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              লেখক
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              বিভাগ
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              উপলব্ধ
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              স্ট্যাটাস
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
              কাজ
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {filteredBooks.map((book) => (
            <tr key={book.id} className="hover:bg-gray-50">
              <td className="px-6 py-4">
                <div className="font-medium text-gray-900">{book.title}</div>
                {book.isbn && (
                  <div className="text-xs text-gray-500">ISBN: {book.isbn}</div>
                )}
              </td>
              <td className="px-6 py-4 text-sm text-gray-700">
                {book.author}
              </td>
              <td className="px-6 py-4 text-sm text-gray-700">
                {book.category || '—'}
              </td>
              <td className="px-6 py-4 text-sm text-gray-700">
                {book.available_copies} / {book.total_copies}
              </td>
              <td className="px-6 py-4">
                <Badge variant={book.available_copies > 0 ? 'success' : 'danger'}>
                  {book.available_copies > 0 ? 'Available' : 'Borrowed'}
                </Badge>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleEdit(book)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(book.id)}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</Card>
{/* ```

---

## Changes কী করলাম:
```
✅ sticky top-0 → Table header scroll করলেও দেখা যাবে
✅ max-h-[500px] → Maximum 500px height
✅ overflow-y-auto → Vertical scroll enable
✅ bg-white → Background color ঠিক থাকবে
```

---

## Save করুন → Browser Refresh → এখন কাজ করবে! 🎉
```
সব বই দেখাবে
Header sticky থাকবে
Scroll smooth হবে */}

      {/* Book Form Modal */}
      <BookForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingBook(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editingBook}
      />
    </div>
  );
}
// ```

// ---

// ## সব ফাইল তৈরি হলে Test করুন:
// ```
// http://localhost:5173/books
// → "নতুন বই যোগ করুন" Click করুন
// → Form fill করুন
// → "যোগ করুন" Click করুন
// → Table এ বই দেখাবে! 🎉