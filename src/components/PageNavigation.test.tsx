import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { Link, MemoryRouter } from "react-router-dom";
import PageNavigation from "./PageNavigation";
import Header from "./Header";

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  vi.stubGlobal("requestAnimationFrame", vi.fn(() => 1));
  vi.stubGlobal("cancelAnimationFrame", vi.fn());
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function renderNavigation() {
  return render(<MemoryRouter initialEntries={["/about"]}>
    <PageNavigation />
    <Link to="/fees">Fees page</Link>
    <Link to="/about">About page</Link>
    <Link to="/treatments#hygiene">Hygiene anchor</Link>
  </MemoryRouter>);
}

describe("page navigation", () => {
  it("resets new pages and repeated links to the top without smooth scrolling", () => {
    renderNavigation();
    vi.mocked(window.scrollTo).mockClear();
    fireEvent.click(screen.getByRole("link", { name: "Fees page" }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "instant" });
    vi.mocked(window.scrollTo).mockClear();
    fireEvent.click(screen.getByRole("link", { name: "Fees page" }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "instant" });
  });

  it("leaves treatment anchor navigation to its target handler", () => {
    renderNavigation();
    vi.mocked(window.scrollTo).mockClear();
    fireEvent.click(screen.getByRole("link", { name: "Hygiene anchor" }));
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it("reapplies the reset after layout and cancels pending work on unmount", () => {
    const { unmount } = renderNavigation();
    const calls = vi.mocked(requestAnimationFrame).mock.calls;
    const callback = calls[calls.length - 1][0];
    vi.mocked(window.scrollTo).mockClear();
    callback(0);
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "instant" });
    unmount();
    expect(cancelAnimationFrame).toHaveBeenCalledWith(1);
  });

  it("closes the mobile menu when its current-page link is selected", () => {
    render(<MemoryRouter initialEntries={["/about"]}><PageNavigation /><Header /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    const menu = screen.getByRole("navigation", { name: "Mobile navigation" });
    fireEvent.click(within(menu).getByRole("link", { name: "About the practice" }));
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).toBeNull();
    expect(screen.getByRole("button", { name: "Open navigation" }).getAttribute("aria-expanded")).toBe("false");
  });
});
