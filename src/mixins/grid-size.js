const GridSizeMixin = {
    methods: {
        gridSize (cards) {
            let packages = Object.keys(cards).length
            let columns = 12
            switch (packages) {
                case 1:
                    columns = 12
                    break
                case 2:
                    columns = 6
                    break
                case 3:
                    columns = 4
                    break
                case 4:
                    columns = 6
                    break
                case 5:
                    columns = 4
                    break
                case 6:
                    columns = 4
                    break
                default:
                    columns = 4
                    break
            }
            let returnValue = `xs12 md${columns}`
            return returnValue
        }
    }
}

export { GridSizeMixin }
