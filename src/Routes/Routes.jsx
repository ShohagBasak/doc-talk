import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../pages/Root/Root';
import ErrorPages from '../pages/ErrorPages/ErrorPages';
import Home from '../pages/Home/Home';
import Booking from '../pages/Booking/Booking';
import Blog from '../pages/Blog/Blog';
import Contact from '../pages/Contact/Contact';
import DoctorDetails from '../pages/DoctorDetails/DoctorDetails';
import BookingDetails from '../pages/BookingDetails/BookingDetails';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPages />,
    children: [
      {
        index: true,
        loader: () => fetch('/Doctors.json'),
        Component: Home
      },
      {
        path: 'booking',
        loader: () => fetch('/Doctors.json'),
        Component: Booking
      },
      {
        path: 'blog',
        Component: Blog
      },
      {
        path: 'contact',
        Component: Contact
      },
      {
        path: 'doctorDetails/:id',
        loader: () => fetch('/Doctors.json'),
        Component: DoctorDetails
      },
      {
        path: 'booking/:docId',
        loader: () => fetch('/Doctors.json'),
        Component: BookingDetails
      }
    ]
  }
]);