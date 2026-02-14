import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Website from "./pages/Website";
import CMSLayout from "./components/CMSLayout";
import Dashboard from "./pages/admin/Dashboard";
import NewsList from "./pages/admin/NewsList";
import NewsEdit from "./pages/admin/NewsEdit";
import ProgramsList from "./pages/admin/ProgramsList";
import ProgramEdit from "./pages/admin/ProgramEdit";
import MediaLibrary from "./pages/admin/MediaLibrary";
import Login from "./pages/Login";
import InitAdmin from "./pages/InitAdmin";

function Router() {
  return (
    <Switch>
      {/* Login Route */}
      <Route path="/login">
        <Login />
      </Route>
      
      {/* Init Admin Route */}
      <Route path="/init-admin">
        <InitAdmin />
      </Route>
      
      {/* CMS Admin Routes */}
      <Route path="/admin">
        <CMSLayout>
          <Dashboard />
        </CMSLayout>
      </Route>
      <Route path="/admin/news">
        <CMSLayout>
          <NewsList />
        </CMSLayout>
      </Route>
      <Route path="/admin/news/new">
        <CMSLayout>
          <NewsEdit />
        </CMSLayout>
      </Route>
      <Route path="/admin/news/:id">
        <CMSLayout>
          <NewsEdit />
        </CMSLayout>
      </Route>
      <Route path="/admin/programs">
        <CMSLayout>
          <ProgramsList />
        </CMSLayout>
      </Route>
      <Route path="/admin/programs/new">
        <CMSLayout>
          <ProgramEdit />
        </CMSLayout>
      </Route>
      <Route path="/admin/programs/:id">
        <CMSLayout>
          <ProgramEdit />
        </CMSLayout>
      </Route>
      <Route path="/admin/media">
        <CMSLayout>
          <MediaLibrary />
        </CMSLayout>
      </Route>
      
      {/* Website Routes - HashRouter handles internal routing */}
      <Route path="/">
        <Website />
      </Route>
      
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
