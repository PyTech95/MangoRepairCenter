function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      <a href="tel:+919310173063" className="bg-yellow-400 p-4 rounded-full shadow-lg">
        📞
      </a>
      <a href="https://wa.me/919310173063" className="bg-green-500 text-white p-4 rounded-full shadow-lg">
        💬
      </a>
    </div>
  );
}

export default FloatingButtons;
