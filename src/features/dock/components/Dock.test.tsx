import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import DockComponent from "./Dock";
import FooterComponent from "../../footer/Footer";

const setup = () => {
  const onClick = vi.fn();
  const items = [
    { icon: <i />, label: "Restart", onClick },
    { icon: <i />, label: "Settings", onClick: () => {}, popover: <p>Panel</p> },
  ];
  render(<DockComponent items={items} />);
  return { onClick, buttons: screen.getAllByRole("button") };
};

describe("DockComponent", () => {
  it("runs the clicked item's action", () => {
    const { onClick, buttons } = setup();
    fireEvent.click(buttons[0]);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("shows a label on focus and hides it on blur", async () => {
    const { buttons } = setup();
    act(() => buttons[0].focus());
    expect((await screen.findByRole("tooltip")).textContent).toBe("Restart");
    act(() => buttons[0].blur());
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  });

  it("opens a panel instead of a label when the item has one", async () => {
    const { buttons } = setup();
    act(() => buttons[1].focus());
    expect(screen.getByText("Panel")).toBeTruthy();
    expect(screen.queryByRole("tooltip")).toBeNull();
    act(() => buttons[1].blur());
    await waitFor(() => expect(screen.queryByText("Panel")).toBeNull());
  });

  it("magnifies items near the mouse and shrinks them back", async () => {
    const { buttons } = setup();
    const width = () => parseFloat(buttons[0].style.width);
    const toolbar = screen.getByRole("toolbar");
    expect(width()).toBe(50);
    fireEvent.mouseMove(toolbar, { clientX: 25 });
    await waitFor(() => expect(width()).toBeGreaterThan(60), { timeout: 3000 });
    fireEvent.mouseLeave(toolbar);
    await waitFor(() => expect(width()).toBeLessThan(55), { timeout: 3000 });
  });
});

describe("FooterComponent", () => {
  it("opens and closes the About box", () => {
    render(<FooterComponent />);
    expect(screen.queryByRole("alert")).toBeNull();
    fireEvent.click(screen.getByText("About"));
    expect(screen.getByRole("alert").textContent).toContain("Typer");
    fireEvent.click(screen.getByRole("button"));
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
