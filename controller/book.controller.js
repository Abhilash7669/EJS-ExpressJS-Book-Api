import Book from "../models/book.model.js";

export async function postBookController(req, res, next) {
  const { title, author, isAvailable, publishedYear, genre } = req.body;

  try {
    // prevent duplication
    const existingBook = await Book.findOne({
      author,
      title,
      publishedYear: Number(publishedYear),
    });

    if (existingBook) {
      // res.status(409).json({
      //   success: false,
      //   message: "Found duplicate",
      //   data: null
      // });
      // return;
      res.render("error", {
        book: title,
        error: "Found Duplicate of this book",
      });
      return;
    }

    await Book.create({
      author,
      isAvailable,
      publishedYear: Number(publishedYear),
      title,
      genre: genre ?? "No Genre Found",
    });

    res.render("success", {
      book: title,
    });

    // res.status(200).json({
    //     success: true,
    //     message: "Added book",
    //     data: book
    // });

    return;
  } catch (error) {
    // res.status(400).json({
    //   success: false,
    //   message: error.message,
    // });
    res.render("error", {
      book: title,
      error: error.message,
    });
  }
}

export async function getBookController(req, res) {
  try {
    const books = await Book.find();
    console.log(books);
    res.render("home", {
      books,
      success: true,
    });
  } catch (error) {
    res.render("home", {
      success: false,
    });
  }
}

export async function getSingleBookController(req, res) {
  const bookId = req.params.id;

  try {
    const book = await Book.findOne({
      _id: bookId,
    });
    res.render("book-detail", {
      book
    });
  } catch (error) {}
}


export async function deleteSingleBookController(req, res) {
  const bookId = req.params.id;
  console.log(bookId, "BOOK ID");
  try {
    await Book.findByIdAndDelete(bookId);
    res.redirect("/api/v1/book/");
  } catch (error) {
    
  }

}
