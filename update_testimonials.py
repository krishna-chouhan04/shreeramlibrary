import re

with open('src/components/Testimonials.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the itemsPerPage calculation with useEffect-based version
old_code = """  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const itemsPerPage = typeof window !== 'undefined' && window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3;

  // Auto-advance carousel
  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (testimonials.length - itemsPerPage + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, [isHovered, itemsPerPage, testimonials.length]);"""

new_code = """  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  // Handle responsive itemsPerPage
  useEffect(() => {
    const calculateItems = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth < 600) {
          setItemsPerPage(1);
        } else if (window.innerWidth < 900) {
          setItemsPerPage(2);
        } else {
          setItemsPerPage(3);
        }
      }
    };

    calculateItems();
    window.addEventListener('resize', calculateItems);
    return () => window.removeEventListener('resize', calculateItems);
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (testimonials.length - itemsPerPage + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, [isHovered, itemsPerPage, testimonials.length]);"""

content = content.replace(old_code, new_code)

with open('src/components/Testimonials.jsx', 'w', encoding='utf-8') as f:
    f.write(content)

print('Updated Testimonials.jsx with better responsive handling')
