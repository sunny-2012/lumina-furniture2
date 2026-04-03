const { useState } = React;

function LuminaFurniture() {
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);   // For hover/expand effect

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Form States
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  // Filtered Products (Search only)
  const filteredProducts = products.filter(product => 
    searchQuery === "" || 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product) => {
    setCart([...cart, { ...product, cartId: Date.now() }]);
    alert(`${product.name} added to cart!`);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      setIsLoggedIn(true);
      setUserName(loginEmail.split('@')[0]);
      setIsModalOpen(false);
      alert("Login successful! Welcome back ✨");
      setLoginEmail("");
      setLoginPassword("");
    } else {
      alert("Please fill all fields");
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (signupName && signupEmail && signupPassword) {
      setIsLoggedIn(true);
      setUserName(signupName);
      setIsModalOpen(false);
      alert("Account created successfully! Welcome to Lumina ✨");
      setSignupName("");
      setSignupEmail("");
      setSignupPassword("");
    } else {
      alert("Please fill all fields");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
    alert("Logged out successfully");
  };

  return React.createElement('div', { className: "min-h-screen" },

    // Navbar with Cool Hover Search Bar
       // Fixed Navbar - Perfect Centered Search Icon + White Circle
    React.createElement('nav', { className: "glass fixed top-0 left-0 right-0 z-50 border-b border-white/10" },
      React.createElement('div', { className: "max-w-7xl mx-auto px-8 py-5 flex justify-between items-center" },
        
        // Left: Logo
        React.createElement('div', { className: "flex items-center gap-3" },
          React.createElement('div', {
            className: "w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl font-bold title-font shadow-lg"
          }, "L"),
          React.createElement('h1', { className: "text-2xl font-semibold tracking-tight title-font" }, "LUMINA")
        ),

        // Right Side: Search + Account + Cart
        React.createElement('div', { className: "flex items-center gap-6" },

          // Search Circle - Perfect Centered Icon
                    // Search Circle - Custom PNG + Perfect Center + Smaller Size
          React.createElement('div', { 
            className: "relative group",
            onMouseEnter: () => setIsSearchFocused(true),
            onMouseLeave: () => {
              if (!searchQuery) setIsSearchFocused(false);
            }
          },
            React.createElement('div', {
              className: `transition-all duration-300 ease-out rounded-full border border-white/30 flex items-center justify-center overflow-hidden
                         ${isSearchFocused || searchQuery 
                           ? 'bg-white w-80 h-11 px-5' 
                           : 'bg-white w-10 h-10'}`
            },
              React.createElement('div', { className: "flex items-center w-full h-full" },
                
                // Custom PNG Icon - Perfect Center
                React.createElement('div', { 
                  className: `flex items-center justify-center flex-shrink-0 transition-all ${isSearchFocused || searchQuery ? 'mr-3' : 'w-full h-full'}` 
                }, 
                  React.createElement('img', {
                    src: "glass.png",   // ← Yeh tumhara uploaded image hai
                    alt: "search",
                    className: "w-5 h-5 object-contain"
                  })
                ),
                
                // Search Input Field
                React.createElement('input', {
                  type: "text",
                  placeholder: "Search furniture...",
                  value: searchQuery,
                  onChange: (e) => setSearchQuery(e.target.value),
                  onFocus: () => setIsSearchFocused(true),
                  className: `bg-transparent border-0 outline-none text-black placeholder-zinc-500 flex-1 text-sm transition-all duration-300 ${isSearchFocused || searchQuery ? 'opacity-100' : 'opacity-0 w-0'}`
                }),

                // Clear Button
                (isSearchFocused || searchQuery) && React.createElement('button', {
                  onClick: () => {
                    setSearchQuery("");
                    setIsSearchFocused(false);
                  },
                  className: "text-zinc-500 hover:text-zinc-800 ml-2 text-xl font-medium"
                }, "×")
              )
            )
          ),

          // Account Button
          isLoggedIn 
            ? React.createElement('div', { className: "flex items-center gap-3" },
                React.createElement('span', { className: "text-sm font-medium" }, `Hi, ${userName}`),
                React.createElement('button', {
                  onClick: handleLogout,
                  className: "text-sm px-5 py-2 hover:text-red-400 transition-colors"
                }, "Logout")
              )
            : React.createElement('button', {
                onClick: () => {
                  setIsModalOpen(true);
                  setActiveTab('login');
                },
                className: "bg-white text-black px-6 py-2.5 text-sm font-medium rounded-2xl hover:bg-amber-400 hover:text-black transition-all"
              }, "Account"),

          // Cart Icon
          React.createElement('div', {
            className: "relative cursor-pointer text-2xl",
            onClick: () => setIsCartOpen(true)
          }, 
            "🛒",
            cart.length > 0 && React.createElement('span', {
              className: "absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium"
            }, cart.length)
          )
        )
      )
    ),

    // Hero Section
    React.createElement('section', { 
      className: "hero-bg h-screen flex items-center justify-center text-center relative pt-16"
    },
      React.createElement('div', { className: "max-w-3xl px-6" },
        React.createElement('h1', { 
          className: "text-7xl md:text-8xl font-bold tracking-tighter title-font leading-none mb-6" 
        }, "Timeless\nFurniture"),
        React.createElement('p', { className: "text-xl text-zinc-300 mb-10" }, "Where minimalism meets luxury"),
        React.createElement('button', {
          onClick: () => document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }),
          className: "glass px-10 py-4 rounded-2xl text-lg font-medium hover:bg-white/10"
        }, "Explore Collection")
      )
    ),

    // Shop Section - Clean (No category buttons)
    React.createElement('section', { id: "shop", className: "max-w-7xl mx-auto px-8 py-20" },
      React.createElement('div', { className: "mb-12" },
        React.createElement('h2', { className: "text-5xl font-semibold title-font tracking-tight" }, "Our Collection")
      ),

      React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" },
        filteredProducts.length > 0 
          ? filteredProducts.map(product =>
              React.createElement('div', {
                key: product.id,
                className: "glass rounded-3xl overflow-hidden group w-full"
              },
                React.createElement('div', { className: "h-80 overflow-hidden" },
                  React.createElement('img', {
                    src: product.image,
                    alt: product.name,
                    className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  })
                ),
                React.createElement('div', { className: "p-7" },
                  React.createElement('p', { className: "text-amber-400 text-xs tracking-widest" }, product.category.toUpperCase()),
                  React.createElement('h3', { className: "text-xl font-semibold mt-3 title-font" }, product.name),
                  React.createElement('p', { className: "text-zinc-400 text-sm mt-2 line-clamp-2" }, product.description),
                  
                  React.createElement('div', { className: "flex justify-between items-center mt-7" },
                    React.createElement('p', { className: "text-2xl font-medium" }, "₹" + product.price.toLocaleString('en-IN')),
                    React.createElement('button', {
                      onClick: () => addToCart(product),
                      className: "bg-white/90 hover:bg-white text-black px-6 py-3 rounded-2xl text-sm font-medium active:scale-95 transition-all"
                    }, "Add to Cart")
                  )
                )
              )
            )
          : React.createElement('div', { 
              className: "col-span-full text-center py-20" 
            },
              React.createElement('p', { className: "text-2xl text-zinc-400" }, 
                searchQuery ? `No results found for "${searchQuery}"` : "Start typing to search products"
              )
            )
      )
    ),

    // Cart Modal (same as before)
    isCartOpen && React.createElement('div', {
      className: "fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4"
    },
      React.createElement('div', {
        className: "glass w-full max-w-lg rounded-3xl overflow-hidden max-h-[90vh] flex flex-col"
      },
        React.createElement('div', { className: "flex justify-between items-center p-6 border-b border-white/10" },
          React.createElement('h2', { className: "text-2xl font-semibold" }, "Your Cart"),
          React.createElement('button', {
            onClick: () => setIsCartOpen(false),
            className: "text-3xl text-zinc-400 hover:text-white"
          }, "×")
        ),

        React.createElement('div', { className: "flex-1 overflow-y-auto p-6 space-y-6" },
          cart.length === 0 
            ? React.createElement('div', { className: "text-center py-12" },
                React.createElement('div', { className: "text-6xl mb-4" }, "🛒"),
                React.createElement('p', { className: "text-zinc-400" }, "Your cart is empty")
              )
            : cart.map(item =>
                React.createElement('div', {
                  key: item.cartId,
                  className: "flex gap-4 bg-white/5 rounded-2xl p-4"
                },
                  React.createElement('img', {
                    src: item.image,
                    alt: item.name,
                    className: "w-24 h-24 object-cover rounded-xl"
                  }),
                  React.createElement('div', { className: "flex-1" },
                    React.createElement('h4', { className: "font-medium" }, item.name),
                    React.createElement('p', { className: "text-amber-400 text-sm" }, "₹" + item.price.toLocaleString('en-IN')),
                    React.createElement('button', {
                      onClick: () => removeFromCart(item.cartId),
                      className: "text-red-400 text-sm mt-2 hover:underline"
                    }, "Remove")
                  )
                )
              )
        ),

        cart.length > 0 && React.createElement('div', { className: "p-6 border-t border-white/10" },
          React.createElement('div', { className: "flex justify-between text-lg font-medium mb-6" },
            React.createElement('span', null, "Total"),
            React.createElement('span', null, "₹" + cartTotal.toLocaleString('en-IN'))
          ),
          React.createElement('button', {
            className: "w-full bg-amber-400 hover:bg-amber-500 text-black font-semibold py-4 rounded-2xl transition-all mb-3",
            onClick: () => {
              alert("Proceeding to Checkout... (Demo)");
              setIsCartOpen(false);
            }
          }, "Proceed to Checkout"),
          React.createElement('button', {
            onClick: () => setIsCartOpen(false),
            className: "w-full py-4 text-zinc-400 hover:text-white transition-colors"
          }, "Continue Shopping")
        )
      )
    ),

    // Account Modal (copy from your previous code if needed)
    isModalOpen && React.createElement('div', {
      className: "fixed inset-0 bg-black/70 flex items-center justify-center z-[100]"
    },
      React.createElement('div', {
        className: "glass w-full max-w-md mx-4 rounded-3xl overflow-hidden"
      },
        React.createElement('div', { className: "flex border-b border-white/10" },
          React.createElement('button', {
            onClick: () => setActiveTab('login'),
            className: `flex-1 py-4 text-lg font-medium ${activeTab === 'login' ? 'text-white border-b-2 border-amber-400' : 'text-zinc-400'}`
          }, "Login"),
          React.createElement('button', {
            onClick: () => setActiveTab('signup'),
            className: `flex-1 py-4 text-lg font-medium ${activeTab === 'signup' ? 'text-white border-b-2 border-amber-400' : 'text-zinc-400'}`
          }, "Sign Up")
        ),

        React.createElement('div', { className: "p-8" },
          activeTab === 'login' 
            ? React.createElement('form', { onSubmit: handleLogin, className: "space-y-6" },
                React.createElement('input', { type: "email", placeholder: "Email Address", value: loginEmail, onChange: (e) => setLoginEmail(e.target.value), className: "w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder-zinc-400 focus:outline-none focus:border-amber-400" }),
                React.createElement('input', { type: "password", placeholder: "Password", value: loginPassword, onChange: (e) => setLoginPassword(e.target.value), className: "w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder-zinc-400 focus:outline-none focus:border-amber-400" }),
                React.createElement('button', { type: "submit", className: "w-full bg-amber-400 hover:bg-amber-500 text-black font-semibold py-4 rounded-2xl transition-all" }, "Login")
              )
            : React.createElement('form', { onSubmit: handleSignup, className: "space-y-6" },
                React.createElement('input', { type: "text", placeholder: "Full Name", value: signupName, onChange: (e) => setSignupName(e.target.value), className: "w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder-zinc-400 focus:outline-none focus:border-amber-400" }),
                React.createElement('input', { type: "email", placeholder: "Email Address", value: signupEmail, onChange: (e) => setSignupEmail(e.target.value), className: "w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder-zinc-400 focus:outline-none focus:border-amber-400" }),
                React.createElement('input', { type: "password", placeholder: "Password", value: signupPassword, onChange: (e) => setSignupPassword(e.target.value), className: "w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder-zinc-400 focus:outline-none focus:border-amber-400" }),
                React.createElement('button', { type: "submit", className: "w-full bg-amber-400 hover:bg-amber-500 text-black font-semibold py-4 rounded-2xl transition-all" }, "Create Account")
              )
        ),

        React.createElement('button', {
          onClick: () => setIsModalOpen(false),
          className: "absolute top-4 right-4 text-zinc-400 hover:text-white text-2xl"
        }, "×")
      )
    ),

    // Footer
    React.createElement('footer', { className: "glass border-t border-white/10 py-16 mt-20" },
      React.createElement('div', { className: "max-w-7xl mx-auto px-8 text-center text-zinc-500 text-sm" },
        React.createElement('p', null, "© 2026 Lumina Furniture • Crafted for those who appreciate elegance")
      )
    )
  );
}

// Render App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(LuminaFurniture));