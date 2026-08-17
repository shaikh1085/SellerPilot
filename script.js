/* =========================================================
   SellerPilot - Global JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------------------------------------------------
     DARK / LIGHT MODE
     --------------------------------------------------------- */

  const themeToggle = document.getElementById("themeToggle");

  function setTheme(theme) {
    if (theme === "light") {
      document.body.classList.add("light");

      if (themeToggle) {
        themeToggle.textContent = "🌙";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
      }

    } else {
      document.body.classList.remove("light");

      if (themeToggle) {
        themeToggle.textContent = "☀️";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
      }
    }

    localStorage.setItem("sellerpilot-theme", theme);
  }

  const savedTheme = localStorage.getItem("sellerpilot-theme");

  if (savedTheme) {
    setTheme(savedTheme);
  } else {
    setTheme("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {

      const isLight =
        document.body.classList.contains("light");

      setTheme(isLight ? "dark" : "light");

    });
  }


  /* ---------------------------------------------------------
     NUMBER HELPERS
     --------------------------------------------------------- */

  window.getNumber = function(id) {

    const element = document.getElementById(id);

    if (!element) {
      return 0;
    }

    const value = parseFloat(element.value);

    return Number.isFinite(value) ? value : 0;
  };


  window.money = function(value) {

    if (!Number.isFinite(value)) {
      value = 0;
    }

    return "$" + value.toFixed(2);
  };


  window.percent = function(value) {

    if (!Number.isFinite(value)) {
      value = 0;
    }

    return value.toFixed(1) + "%";
  };


  /* ---------------------------------------------------------
     GENERIC CALCULATOR HELPERS
     --------------------------------------------------------- */

  window.setText = function(id, value) {

    const element = document.getElementById(id);

    if (element) {
      element.textContent = value;
    }

  };


  window.showResult = function(id, value) {

    const element = document.getElementById(id);

    if (!element) {
      return;
    }

    element.textContent = value;

    element.classList.add("result-updated");

    setTimeout(() => {
      element.classList.remove("result-updated");
    }, 300);

  };


  /* ---------------------------------------------------------
     FBA PROFIT CALCULATOR
     --------------------------------------------------------- */

  window.calculateProfit = function() {

    const sellingPrice = getNumber("sellingPrice");
    const productCost = getNumber("productCost");
    const amazonFees = getNumber("amazonFees");
    const shipping = getNumber("shipping");
    const ppc = getNumber("ppc");
    const otherCosts = getNumber("otherCosts");

    const totalCosts =
      productCost +
      amazonFees +
      shipping +
      ppc +
      otherCosts;

    const profit =
      sellingPrice -
      totalCosts;

    const margin =
      sellingPrice > 0
        ? (profit / sellingPrice) * 100
        : 0;

    const roi =
      productCost > 0
        ? (profit / productCost) * 100
        : 0;

    setText("profit", money(profit));
    setText("revenue", money(sellingPrice));
    setText("costs", money(totalCosts));
    setText("margin", percent(margin));
    setText("roi", percent(roi));
    setText("breakEven", money(totalCosts));

  };


  /* ---------------------------------------------------------
     FBA FEE CALCULATOR
     --------------------------------------------------------- */

  window.calculateFees = function() {

    const sellingPrice = getNumber("feeSellingPrice");

    const referralRate =
      getNumber("referralRate");

    const fulfillmentFee =
      getNumber("fulfillmentFee");

    const storageFee =
      getNumber("storageFee");

    const otherFee =
      getNumber("otherFee");

    const referralFee =
      sellingPrice * (referralRate / 100);

    const totalFees =
      referralFee +
      fulfillmentFee +
      storageFee +
      otherFee;

    const feePercentage =
      sellingPrice > 0
        ? (totalFees / sellingPrice) * 100
        : 0;

    setText(
      "referralFee",
      money(referralFee)
    );

    setText(
      "totalFees",
      money(totalFees)
    );

    setText(
      "feePercentage",
      percent(feePercentage)
    );

  };


  /* ---------------------------------------------------------
     ROI CALCULATOR
     --------------------------------------------------------- */

  window.calculateROI = function() {

    const investment =
      getNumber("roiInvestment");

    const revenue =
      getNumber("roiRevenue");

    const costs =
      getNumber("roiCosts");

    const profit =
      revenue -
      costs;

    const roi =
      investment > 0
        ? (profit / investment) * 100
        : 0;

    const margin =
      revenue > 0
        ? (profit / revenue) * 100
        : 0;

    setText(
      "roiProfit",
      money(profit)
    );

    setText(
      "roiResult",
      percent(roi)
    );

    setText(
      "roiMargin",
      percent(margin)
    );

  };


  /* ---------------------------------------------------------
     FBA VS FBM CALCULATOR
     --------------------------------------------------------- */

  window.calculateFulfillment = function() {

    const sellingPrice =
      getNumber("fulfillmentPrice");

    const productCost =
      getNumber("fulfillmentProductCost");

    const fbaFees =
      getNumber("fbaTotalCost");

    const fbmShipping =
      getNumber("fbmShipping");

    const fbmHandling =
      getNumber("fbmHandling");

    const fbmFees =
      getNumber("fbmOtherFees");

    const fbaProfit =
      sellingPrice -
      productCost -
      fbaFees;

    const fbmProfit =
      sellingPrice -
      productCost -
      fbmShipping -
      fbmHandling -
      fbmFees;

    setText(
      "fbaProfit",
      money(fbaProfit)
    );

    setText(
      "fbmProfit",
      money(fbmProfit)
    );

    const difference =
      fbaProfit -
      fbmProfit;

    setText(
      "fulfillmentDifference",
      money(Math.abs(difference))
    );

    let recommendation = "";

    if (fbaProfit > fbmProfit) {
      recommendation =
        "FBA has the higher estimated profit.";
    }
    else if (fbmProfit > fbaProfit) {
      recommendation =
        "FBM has the higher estimated profit.";
    }
    else {
      recommendation =
        "Both methods have the same estimated profit.";
    }

    setText(
      "fulfillmentRecommendation",
      recommendation
    );

  };


  /* ---------------------------------------------------------
     BREAK-EVEN CALCULATOR
     --------------------------------------------------------- */

  window.calculateBreakEven = function() {

    const fixedCosts =
      getNumber("fixedCosts");

    const variableCost =
      getNumber("variableCost");

    const sellingPrice =
      getNumber("breakEvenSellingPrice");

    const contribution =
      sellingPrice -
      variableCost;

    const units =
      contribution > 0
        ? fixedCosts / contribution
        : 0;

    const revenue =
      units *
      sellingPrice;

    setText(
      "breakEvenUnits",
      Math.ceil(units).toLocaleString()
    );

    setText(
      "breakEvenRevenue",
      money(revenue)
    );

  };


  /* ---------------------------------------------------------
     AMAZON PRICING CALCULATOR
     --------------------------------------------------------- */

  window.calculatePricing = function() {

    const productCost =
      getNumber("pricingProductCost");

    const fees =
      getNumber("pricingFees");

    const shipping =
      getNumber("pricingShipping");

    const advertising =
      getNumber("pricingAdvertising");

    const targetMargin =
      getNumber("targetMargin");

    const fixedCosts =
      productCost +
      fees +
      shipping +
      advertising;

    const marginDecimal =
      targetMargin / 100;

    let requiredPrice = 0;

    if (marginDecimal < 1) {
      requiredPrice =
        fixedCosts /
        (1 - marginDecimal);
    }

    const expectedProfit =
      requiredPrice -
      fixedCosts;

    setText(
      "recommendedPrice",
      money(requiredPrice)
    );

    setText(
      "expectedPricingProfit",
      money(expectedProfit)
    );

    setText(
      "pricingMargin",
      percent(targetMargin)
    );

  };


  /* ---------------------------------------------------------
     AUTO CALCULATE EXISTING PROFIT CALCULATOR
     --------------------------------------------------------- */

  if (
    document.getElementById("sellingPrice") &&
    document.getElementById("profit")
  ) {
    calculateProfit();
  }


  /* ---------------------------------------------------------
     ENTER KEY SUPPORT
     --------------------------------------------------------- */

  document.addEventListener("keydown", (event) => {

    if (event.key !== "Enter") {
      return;
    }

    const active =
      document.activeElement;

    if (
      active &&
      active.tagName === "INPUT"
    ) {

      const calculator =
        active.closest(".calculator");

      if (!calculator) {
        return;
      }

      const button =
        calculator.querySelector(
          ".calculate-btn"
        );

      if (button) {
        button.click();
      }

    }

  });

});
