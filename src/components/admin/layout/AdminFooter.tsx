export default function AdminFooter() {
  return (
    <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
      <span>Copyright &copy; {new Date().getFullYear()} Navya EdTech. All rights reserved.</span>
      <span>Admin Console</span>
    </footer>
  );
}
