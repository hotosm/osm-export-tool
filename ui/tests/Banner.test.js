import React from "react";
import ReactDOM from "react-dom";
import { IntlProvider } from "react-intl";
import Banner from "../app/components/Banner";

describe("tracking consent", () => {
  let container;
  const render = () =>
    ReactDOM.render(
      <IntlProvider locale="en">
        <Banner />
      </IntlProvider>,
      container
    );

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    window._paq = [];
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
    localStorage.removeItem("accept-consent");
    delete window._paq;
  });

  [false, true].forEach((accept) => {
    it("dismisses and remembers " + accept, () => {
      render();
      container.querySelectorAll("button")[accept ? 1 : 0].click();
      expect(container.querySelector(".banner")).toBeNull();
      expect(localStorage.getItem("accept-consent")).toBe(String(accept));
      expect(window._paq).toEqual([
        [accept ? "rememberConsentGiven" : "forgetConsentGiven"],
      ]);
      ReactDOM.unmountComponentAtNode(container);
      render();
      expect(container.querySelector(".banner")).toBeNull();
    });
  });

  it("can decline without Matomo", () => {
    delete window._paq;
    render();
    container.querySelector("button").click();
    expect(container.querySelector(".banner")).toBeNull();
  });
});
