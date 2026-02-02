export function Footer() {
  return (
    <footer className="mt-12 border-t bg-card">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground md:px-6">
        <p>&copy; {new Date().getFullYear()} NewsFeed. All rights reserved.</p>
      </div>
    </footer>
  );
}
