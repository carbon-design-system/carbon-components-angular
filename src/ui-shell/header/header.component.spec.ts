import { Component } from "@angular/core";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";

import { Header } from "./header.component";
import { Hamburger } from "../index";
import { RouterModule } from "@angular/router";

/**
 * Testing component for projecting an cds-hamburger component
 * inside of an cds-header component.
 */
@Component({
	selector: "cds-hamburger-test",
	template: `
		<cds-header>
			<cds-hamburger />
		</cds-header>
	`,
	imports: [Header, Hamburger]
})
class HamburgerTest {}

@Component({
	template: `
		<ng-template #brand><span>Template Brand</span></ng-template>
		<cds-header [brand]="brand" [name]="name" />
	`,
	imports: [Header]
})
class TemplateBrandTest {
	name: string;
}

describe("UI Shell Header", () => {
	let component: Header;
	let fixture: ComponentFixture<Header>;
	let element: HTMLElement;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [HamburgerTest, TemplateBrandTest],
			providers: []
		});

		fixture = TestBed.createComponent(Header);
		component = fixture.componentInstance;
		element = fixture.debugElement.query(By.css(".cds--header")).nativeElement;
		fixture.detectChanges();
	});

	it("should work", () => {
		expect(component instanceof Header).toBe(true);
	});

	it("should have a default brand of 'IBM'", () => {
		const brandElement = element.querySelector(".cds--header__name--prefix");
		expect(brandElement).toBeDefined();
		expect(brandElement.textContent.trim()).toEqual("IBM");
	});

	it("should be able to set a custom brand", () => {
		const brand = "Foo Brand";
		component.brand = brand;
		fixture.detectChanges();

		const brandElement = element.querySelector(".cds--header__name--prefix");
		expect(brandElement).toBeDefined();
		expect(brandElement.textContent.trim()).toEqual(brand);
	});

	it("should be able to set a custom name", () => {
		const name = "Foo Name";
		component.name = name;
		fixture.detectChanges();

		const nameElement = element.querySelector(".cds--header__name");
		expect(nameElement).toBeDefined();
		expect(nameElement.textContent).toContain(name);
	});

	it("should not include a missing name in the accessible label", () => {
		expect(element.getAttribute("aria-label")).toBe("IBM");
	});

	it("should include a string brand and name in the accessible label", () => {
		component.brand = "Foo Brand";
		component.name = "Foo Name";
		fixture.detectChanges();

		expect(element.getAttribute("aria-label")).toBe("Foo Brand Foo Name");
	});

	it("should use the name for a template brand and omit an empty label", () => {
		const templateFixture = TestBed.createComponent(TemplateBrandTest);
		templateFixture.detectChanges();
		const header: HTMLElement = templateFixture.nativeElement.querySelector("header");

		expect(header.textContent).toContain("Template Brand");
		expect(header.hasAttribute("aria-label")).toBe(false);

		templateFixture.componentInstance.name = "Product Name";
		templateFixture.detectChanges();
		expect(header.getAttribute("aria-label")).toBe("Product Name");
	});

	it("should project a hamburger component", () => {
		const headerWithHamburger = TestBed.createComponent(HamburgerTest);
		const element = headerWithHamburger.nativeElement;

		expect(element.querySelector("header > cds-hamburger")).toBeDefined();
	});
});
