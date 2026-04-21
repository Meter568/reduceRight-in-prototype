function MyArray(...items) {
    this.length = 0;

    for (let i = 0; i < items.length; i++) {
        this[i] = items[i];
        this.length++;
    }
}

function MyArrayProto() {
    this.reduceRight = function (callbackfn, initialValue) {
        let result;
        let startIndex;

        if (initialValue !== undefined) {
            result = initialValue;
            startIndex = this.length - 1;
        } else {
            if (this.length === 0) {
                return "Reduce of empty array with no initial value";
            }
            result = this[this.length - 1];
            startIndex = this.length - 2;
        }

        for (let i = startIndex; i >= 0; i--) {
            result = callbackfn(result, this[i], i, this);
        }

        return result;
    };
}

MyArray.prototype = new MyArrayProto();

const array = new MyArray(10, 20, 30);

const result = array.reduceRight((acc, curr) => acc + curr);
console.log(result);
