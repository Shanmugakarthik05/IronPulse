import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Login } from "./components/Login";
import { Onboarding } from "./components/Onboarding";
import { Home } from "./components/Home";
import { Feed } from "./components/Feed";
import { Workout } from "./components/Workout";
import { Leaderboard } from "./components/Leaderboard";
import { Profile } from "./components/Profile";
import { Team } from "./components/Team";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/onboarding",
    element: <Onboarding />,
  },
  {
    path: "/app",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "feed", element: <Feed /> },
      { path: "workout", element: <Workout /> },
      { path: "leaderboard", element: <Leaderboard /> },
      { path: "profile", element: <Profile /> },
      { path: "team", element: <Team /> },
    ],
  },
]);
