window.onload = () => {
  const defaultPosition = 3;
  const collection = document.querySelector('[ct-cmsinsert-element="wrapper"]');
  const staticElements = document.querySelectorAll(
    '[ct-cmsinsert-element^="target"]'
  );
  const staticElementsArray = Array.from(staticElements);

  staticElementsArray.forEach((static, index) => {
    const instanceNumber = index + 1;
    const adPosition =
      parseInt(static.getAttribute("ct-cmsinsert-position")) || defaultPosition;
    collection.insertBefore(static, collection.children[adPosition - 1]);

    // Function to check and reposition the static content
    const checkStaticPosition = () => {
      if (collection.children[adPosition - 1] !== static) {
        collection.insertBefore(static, collection.children[adPosition - 1]);
      }
    };

    // Check the static content position periodically
    setInterval(checkStaticPosition, 1000); // Adjust the interval as needed
  });

  // Create a MutationObserver to watch for changes in the DOM
  const observer = new MutationObserver(() => {
    // When the DOM changes, re-run the positioning logic for each static element
    staticElementsArray.forEach((static, index) => {
      const adPosition =
        parseInt(static.getAttribute("ct-cmsinsert-position")) ||
        defaultPosition;
      collection.insertBefore(static, collection.children[adPosition - 1]);
    });
  });

  // Configure the observer to watch for changes in the wrapper element
  const observerConfig = { childList: true, subtree: true };
  observer.observe(collection, observerConfig);
};
