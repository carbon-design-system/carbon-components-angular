import { TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { Component } from "@angular/core";
import { DatePicker } from "./datepicker.component";
import { FormControl, FormsModule, ReactiveFormsModule } from "@angular/forms";

@Component({
	template: `
	<cds-date-picker
		label="Date picker label"
		placeholder="mm/dd/yyyy"
		theme="light"
		[(ngModel)]="value"
		[disabled]="disabled"
		[invalid]="invalid"
		invalidText="invalid text"
		dateFormat="m/d/Y"
		(valueChange)="onValueChange()" />
	`,
	imports: [DatePicker, FormsModule]
})
class DatePickerTest {
	value = new Date(new Date().getFullYear(), 5, 15);
	disabled = false;
	invalid = false;
	onValueChange() {}
}

@Component({
	template: "<cds-date-picker [formControl]=\"control\" />",
	imports: [DatePicker, ReactiveFormsModule]
})
class ReactiveDatePickerTest {
	control = new FormControl(null);
}

describe("DatePicker", () => {
	let fixture, element, wrapper;
	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [
				DatePickerTest
			]
		});
	});

	it("should work", () => {
		fixture = TestBed.createComponent(DatePicker);
		expect(fixture.componentInstance instanceof DatePicker).toBe(true);
	});

	it("should set label to Date picker label", () => {
		fixture = TestBed.createComponent(DatePickerTest);
		element = fixture.debugElement.query(By.css("cds-date-picker"));
		fixture.detectChanges();
		/**
		 * @todo
		 * Verify if new control flow syntax still requires `space` preceding and succeeding label
		 */
		expect(element.nativeElement.textContent).toEqual(" Date picker label ");
	});

	it("should set the value of the component to be the value specified in the wrapper", async() => {
		fixture = TestBed.createComponent(DatePickerTest);
		wrapper = fixture.componentInstance;
		fixture.detectChanges();
		await fixture.whenStable();

		element = fixture.debugElement.query(By.css("cds-date-picker"));
		expect(element.componentInstance.value).toBe(wrapper.value);

		wrapper.value =  new Date(new Date().getFullYear(), 14, 50);
		fixture.detectChanges();
		await fixture.whenStable();

		element = fixture.debugElement.query(By.css("cds-date-picker"));
		expect(element.componentInstance.value).toBe(wrapper.value);
	});

	it("should set placeholder to mm/dd/yyyy", () => {
		fixture = TestBed.createComponent(DatePickerTest);
		fixture.detectChanges();
		element = fixture.debugElement.query(By.css("input"));
		expect(element.nativeElement.placeholder).toEqual("mm/dd/yyyy");
	});

	it("should disable input", () => {
		fixture = TestBed.createComponent(DatePickerTest);
		fixture.detectChanges();
		fixture.componentInstance.disabled = true;
		fixture.detectChanges();
		element = fixture.debugElement.query(By.css("input"));
		expect(element.nativeElement.disabled).toBeTruthy();
	});

	it("should synchronize the native mobile input with the disabled binding", () => {
		spyOnProperty(navigator, "userAgent", "get").and.returnValue("Android");
		const mobileFixture = TestBed.createComponent(DatePickerTest);
		mobileFixture.detectChanges();

		const nativeInput = mobileFixture.nativeElement.querySelector("input.flatpickr-mobile") as HTMLInputElement;
		expect(nativeInput).not.toBeNull();
		expect(nativeInput.disabled).toBeFalse();

		mobileFixture.componentInstance.disabled = true;
		mobileFixture.detectChanges();
		expect(nativeInput.disabled).toBeTrue();

		mobileFixture.componentInstance.disabled = false;
		mobileFixture.detectChanges();
		expect(nativeInput.disabled).toBeFalse();
	});

	it("should synchronize the native mobile input with a reactive form control", () => {
		spyOnProperty(navigator, "userAgent", "get").and.returnValue("Android");
		const mobileFixture = TestBed.createComponent(ReactiveDatePickerTest);
		const { control } = mobileFixture.componentInstance;
		control.disable();
		mobileFixture.detectChanges();

		const nativeInput = mobileFixture.nativeElement.querySelector("input.flatpickr-mobile") as HTMLInputElement;
		expect(nativeInput).not.toBeNull();
		expect(nativeInput.disabled).toBeTrue();

		control.enable();
		mobileFixture.detectChanges();
		expect(nativeInput.disabled).toBeFalse();

		control.disable();
		mobileFixture.detectChanges();
		expect(nativeInput.disabled).toBeTrue();
	});

	it("should set date format to m/d/Y", () => {
		fixture = TestBed.createComponent(DatePickerTest);
		element = fixture.debugElement.query(By.css("cds-date-picker"));
		fixture.detectChanges();
		expect(element.componentInstance.dateFormat).toEqual("m/d/Y");
	});

	it("should set theme to light", () => {
		fixture = TestBed.createComponent(DatePickerTest);
		element = fixture.debugElement.query(By.css("cds-date-picker"));
		fixture.detectChanges();
		expect(element.componentInstance.theme).toEqual("light");
		expect(element.nativeElement.querySelector(".cds--date-picker--light")).toBeTruthy();
	});

	it("should set invalid to true and set the invalidText to 'invalid text'", () => {
		fixture = TestBed.createComponent(DatePickerTest);
		element = fixture.debugElement.query(By.css("cds-date-picker"));
		fixture.componentInstance.invalid = true;
		fixture.detectChanges();
		expect(element.componentInstance.invalid).toBe(true);
		expect(element.nativeElement.getAttribute("invalidText")).toEqual("invalid text");
		expect(element.nativeElement.querySelector(".cds--form-requirement").textContent).toEqual(" invalid text ");
	});

	it("should call onValueChange on valueChange event", () => {
		fixture = TestBed.createComponent(DatePickerTest);
		element = fixture.debugElement.query(By.css("cds-date-picker"));
		wrapper = fixture.componentInstance;
		fixture.detectChanges();
		spyOn(wrapper, "onValueChange");
		element.triggerEventHandler("valueChange", {target: {value: wrapper.value}});
		fixture.detectChanges();
		expect(wrapper.onValueChange).toHaveBeenCalled();
	});
});
