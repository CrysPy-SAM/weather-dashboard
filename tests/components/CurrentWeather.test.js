import { mount } from "@vue/test-utils";
import { describe, it, expect } from "vitest";
import CurrentWeather from "../../src/components/CurrentWeather.vue";

describe("CurrentWeather Component", () => {
  it("shows loading text when loading is true", () => {
    const wrapper = mount(CurrentWeather, {
      props: {
        loading: true,
      },
    });

    expect(wrapper.text()).toContain("Loading...");
  });
});
