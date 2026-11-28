/* ======================================
TREEHOUSE POS
PEMBELIAN MASSAL
PERHITUNGAN TOTAL
FILE: masal-total.js
====================================== */

Object.assign(PembelianMassal, {

    /* ======================================
       HITUNG TOTAL PEMBELIAN
    ====================================== */

    getTotal() {

        return this.items.reduce(
            (sum, item) =>
                sum + PembelianMassalItem.itemTotal(item),
            0
        );
    },

    /* ======================================
       UPDATE TOTAL
    ====================================== */

    updateTotal() {

        const totalElement = document.getElementById(
            "massal-grand-total"
        );

        const total = this.getTotal();

        if (totalElement) {

            totalElement.textContent =
                this.formatRupiah(total);
        }

        const nominalInput = document.getElementById(
            "massal-nominal"
        );

        const nominal = Number(
            nominalInput?.value || 0
        );

        const hutangElement = document.getElementById(
            "massal-hutang"
        );

        if (hutangElement) {

            const hutang = Math.max(
                0,
                total - (
                    Number.isFinite(nominal)
                        ? nominal
                        : 0
                )
            );

            hutangElement.textContent =
                this.formatRupiah(hutang);
        }

        document.querySelectorAll(
            "#massal-items [data-massal-total], " +
            "#massal-mobile-items [data-massal-total]"
        ).forEach(element => {

            const index = Number(
                element.dataset.massalTotal
            );

            const item = this.items[index];

            if (item) {

                element.textContent =
                    this.formatRupiah(
                        PembelianMassalItem.itemTotal(item)
                    );
            }
        });
    }

});