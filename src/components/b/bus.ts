"use client";
// Tiny event bus so any "Book" control on option B can open the booking drawer.
export const BOOK_EVENT = "laiva:b-book";
export const openBooking = () => window.dispatchEvent(new CustomEvent(BOOK_EVENT));
// …and so the footer's "Back to the film" tile can open the film on the home page.
export const FILM_EVENT = "laiva:b-film";
export const openFilm = () => window.dispatchEvent(new CustomEvent(FILM_EVENT));
