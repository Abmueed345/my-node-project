import { expect } from "chai";
import { add } from "../src/index.js";

describe("Math tests", function () {
  it("should add two numbers", function () {
    expect(add(2, 3)).to.equal(5);
  });

  it("should handle negatives", function () {
    expect(add(-2, -3)).to.equal(-5);
  });
});
